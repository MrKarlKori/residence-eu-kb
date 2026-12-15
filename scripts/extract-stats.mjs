#!/usr/bin/env node
/**
 * Offline, strictly anonymized statistics extractor for rezydent-kb.
 *
 * Reads local Telegram JSON export (rezydent_unia_dump/result.json — gitignored, NEVER bundled),
 * computes 2025–2026 per-voivodeship timeline aggregates across all 16 Polish voivodeships,
 * deduplicates per user/stage, and prints/writes strictly anonymized aggregates.
 *
 * Usage:
 *   node scripts/extract-stats.mjs                # print summary JSON to stdout
 *   node scripts/extract-stats.mjs --write        # update src/data/stats.ts directly
 *   node scripts/extract-stats.mjs --audit=<path> # write local audit samples (keep outside repo!)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const shouldWrite = args.includes('--write');
const auditArg = args.find((a) => a.startsWith('--audit='));
const auditPath = auditArg ? auditArg.slice('--audit='.length) : null;
const dumpArg = args.find((a) => !a.startsWith('--'));
const dumpPath = dumpArg
  ? path.resolve(dumpArg)
  : path.join(repoRoot, 'rezydent_unia_dump', 'result.json');

if (!fs.existsSync(dumpPath)) {
  console.error(`Chat dump not found at: ${dumpPath}`);
  console.error('Pass a custom path as an argument: node scripts/extract-stats.mjs <path-to-result.json>');
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(dumpPath, 'utf8'));
const messages = raw.messages || [];

const extractText = (textField) => {
  if (typeof textField === 'string') return textField;
  if (Array.isArray(textField)) {
    return textField
      .map((part) => (typeof part === 'string' ? part : part?.text ?? ''))
      .join('');
  }
  return '';
};

const VOIV_PATTERNS = {
  mazowieckie: /варшав|мазов|mazowieck|inpol|warszaw|\bmuw\b|маршалковск|круч[аой]|krucz|bankow|радом|плоцк/i,
  malopolskie: /краков|кракаў|краків|малополь|malopolsk|małopolsk|infoopt|krak[oó]w|пши\s*ронде/i,
  dolnoslaskie: /вроцлав|нижнесилез|dolno[sś]l|wroc[lł]aw|\bduw\b|przybysz|\bwroc\b/i,
  pomorskie: /гданьск|гданськ|гдын|сопот|труймяст|помор(?!ск.*запад)|pomorsk|gda[nń]sk|gdyni|tr[oó]jmia|слупск/i,
  wielkopolskie: /познан|великополь|wielkopolsk|pozna[nń]|\bwuw\b|лешно|leszno/i,
  lodzkie: /лодз|[lł][oó]d[zź]|лодзин/i,
  podlaskie: /белосток|білосток|беласток|подляс|bia[lł]ystok|podlask/i,
  slaskie: /катовиц|катовіц|силез|[sś]l[aą]sk|katowic|бельско|ченстохов/i,
  warminsko_mazurskie: /ольштын|ольштин|olsztyn|вармин|warmi[nń]sk|\bwmuw\b|алленштайн/i,
  podkarpackie: /жешув|rzesz[oó]w|подкарпат|podkarpack/i,
  kujawsko_pomorskie: /быдгощ|торун|bydgoszcz|toru[nń]|куяв|kujawsk/i,
  lubelskie: /люблин|lublin|lubelsk/i,
  zachodniopomorskie: /щецин|szczecin|западнопомор|zachodniopom/i,
  opolskie: /опол[ея]|opolsk|\bopole\b/i,
  lubuskie: /зелен[ао]я?\s*гур|гожув|zielona\s*g[oó]ra|gorz[oó]w|lubusk/i,
  swietokrzyskie: /кельц|kielc|[sś]wi[eę]tokrzysk/i,
};

const TOPIC_PATTERNS = {
  urzad: /уженд|ужонд|wezwanie|везван|ponaglenie|понаглен|отпечатк|биометр|e-dor|е-дор|доренч|дециз|скарг|суд|wsa/i,
  income: /доход|1010|823|\bpit\b|пит|jdg|ип|рычалт|ryczałt|зус|zus|us-7|умова|зарплат|рент/i,
  mos: /\bmos\b|мос|внёсек|вньосек|wniosek|\bupo\b|упо|profil zaufany|зауфан|браки формальн/i,
  stay: /5 лет|пять лет|выезд|непрерыв|стаж|студенч|учёб|учеб|covid|ковид|straż graniczna|страж гранич/i,
  language: /\bb1\b|б1|сертификат|экзамен.*польск|полицеал|диплом.*вуз|certyfikat/i,
  payments: /640|100\s*(зл|zł|pln)|оплат|skarbowa|скарбов|возврат.*оплат/i,
};

const TOPIC_LABELS = {
  urzad: 'Уженд, отпечатки, wezwanie, e-Doręczenia, сроки',
  income: 'Доход (1010/823 zł), PIT, ZUS US-7, JDG',
  mos: 'MOS 2.0, поля анкеты, UPO, braki formalne',
  stay: '5 лет пребывания, выезды, учёба, COVID-19',
  language: 'Польский язык B1, экзамен, сертификат',
  payments: 'Оплаты 640 / 100 zł и невозвратность',
};

const MONTH_LABELS_RU = {
  '01': 'Янв', '02': 'Фев', '03': 'Мар', '04': 'Апр', '05': 'Май', '06': 'Июн',
  '07': 'Июл', '08': 'Авг', '09': 'Сен', '10': 'Окт', '11': 'Ноя', '12': 'Дек',
};

function detectVoivInText(text) {
  const hits = [];
  for (const [v, rx] of Object.entries(VOIV_PATTERNS)) {
    if (rx.test(text)) hits.push(v);
  }
  return hits;
}

// Pass 1: index messages & infer each user's unambiguous primary voivodeship
const msgById = new Map();
const userVoivCounts = new Map();
let maxDumpDate = '2025-01-01';

for (const m of messages) {
  if (m.type !== 'message') continue;
  const dateStr = (m.date || '').slice(0, 10);
  if (dateStr > maxDumpDate) maxDumpDate = dateStr;
  const text = extractText(m.text);
  msgById.set(m.id, { ...m, _text: text });
  if (!m.from_id || !text) continue;
  const hits = detectVoivInText(text);
  if (hits.length === 1) {
    if (!userVoivCounts.has(m.from_id)) userVoivCounts.set(m.from_id, {});
    userVoivCounts.get(m.from_id)[hits[0]] = (userVoivCounts.get(m.from_id)[hits[0]] || 0) + 1;
  }
}

const userPrimaryVoiv = new Map();
for (const [uid, counts] of userVoivCounts.entries()) {
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 1 || sorted[0][1] >= sorted[1][1] * 2) {
    userPrimaryVoiv.set(uid, sorted[0][0]);
  }
}

function resolveVoiv(m) {
  const direct = detectVoivInText(m._text);
  if (direct.length === 1) return direct[0];
  if (direct.length > 1) {
    const firstLine = m._text.split('\n')[0] || '';
    const fl = detectVoivInText(firstLine);
    if (fl.length === 1) return fl[0];
  }
  if (m.reply_to_message_id) {
    const parent = msgById.get(m.reply_to_message_id);
    if (parent) {
      const ph = detectVoivInText(parent._text);
      if (ph.length === 1) return ph[0];
    }
  }
  if (m.from_id && userPrimaryVoiv.has(m.from_id)) {
    return userPrimaryVoiv.get(m.from_id);
  }
  return null;
}

const MONTHS_MAP = {
  январ: 1, янв: 1, січ: 1, студз: 1, stycz: 1,
  феврал: 2, фев: 2, лют: 2, lut: 2,
  март: 3, мар: 3, берез: 3, сакав: 3, marz: 3, marc: 3,
  апрел: 4, апр: 4, квіт: 4, красав: 4, kwiet: 4,
  май: 5, мая: 5, мае: 5, трав: 5, maj: 5,
  июн: 6, черв: 6, чэрв: 6, czerw: 6,
  июл: 7, лип: 7, ліп: 7, lip: 7,
  август: 8, авг: 8, серп: 8, жніў: 8, sierp: 8,
  сентябр: 9, сент: 9, верес: 9, верас: 9, wrzes: 9, wrześ: 9,
  октябр: 10, окт: 10, жовт: 10, кастрыч: 10, paźdz: 10, pazdz: 10,
  ноябр: 11, ноя: 11, листоп: 11, лістап: 11, listopa: 11,
  декабр: 12, дек: 12, груд: 12, снеж: 12, grud: 12,
};

function findMonthNumber(str) {
  const low = str.toLowerCase();
  for (const [prefix, num] of Object.entries(MONTHS_MAP)) {
    if (new RegExp(`(^|[^a-zа-яёіїўąęćłńóśźż])${prefix}[a-zа-яёіїўąęćłńóśźż]*`, 'i').test(low)) {
      return num;
    }
  }
  return null;
}

function parseDateInClause(clause, msgDateObj) {
  const msgY = msgDateObj.getUTCFullYear();
  const msgM = msgDateObj.getUTCMonth() + 1;

  // 1. ISO YYYY-MM-DD
  let m = clause.match(/\b(202[0-7])-(\d{2})-(\d{2})\b/);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));

  // 2. DD.MM.YYYY / DD/MM/YYYY / DD-MM-YYYY / DD.MM.YY
  m = clause.match(/\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/);
  if (m) {
    let y = +m[3];
    if (y < 100) y += 2000;
    const mo = +m[2];
    const d = +m[1];
    if (y >= 2020 && y <= 2027 && mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      return new Date(Date.UTC(y, mo - 1, d));
    }
  }

  // 3. MM.YYYY
  m = clause.match(/(?<![\d./-])\b(0?[1-9]|1[0-2])\.(202[0-7])\b/);
  if (m) {
    return new Date(Date.UTC(+m[2], +m[1] - 1, 15));
  }

  // 4. DD.MM (no year)
  m = clause.match(/(?<![\d./-])\b(\d{1,2})\.(\d{2})\b(?![.\d])/);
  if (m) {
    const d = +m[1];
    const mo = +m[2];
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      const y = mo > msgM + 1 ? msgY - 1 : msgY;
      return new Date(Date.UTC(y, mo - 1, d));
    }
  }

  // 5. "сегодня" / "вчера"
  if (/(^|[^a-zа-яёіїў])(сегодня|сьогодні|сёння)([^a-zа-яёіїў]|$)/i.test(clause)) {
    return new Date(msgDateObj.getTime());
  }
  if (/(^|[^a-zа-яёіїў])(вчера|вчора|учора)([^a-zа-яёіїў]|$)/i.test(clause)) {
    return new Date(msgDateObj.getTime() - 86400000);
  }

  // 6. "[day?] <monthName> [year?]"
  const mo = findMonthNumber(clause);
  if (mo) {
    const dayMatch = clause.match(/\b(\d{1,2})\s+[а-яёіїўa-ząęćłńóśźż]{3,}/i);
    let day = dayMatch ? parseInt(dayMatch[1], 10) : 15;
    if (day < 1 || day > 31) day = 15;
    if (/начал[ео]|початк/i.test(clause)) day = 5;
    else if (/конц[еа]|кінц/i.test(clause)) day = 25;
    const yearMatch = clause.match(/\b(202[0-7])\b/);
    let y = yearMatch ? parseInt(yearMatch[1], 10) : mo > msgM + 1 ? msgY - 1 : msgY;
    return new Date(Date.UTC(y, mo - 1, day));
  }

  return null;
}

const NON_RESIDENT_RX =
  /(^|[^a-zа-яёіїў])(кчп|ксп|pobyt\s+czasowy|pobyt\s+stały|побыт\s+часов|побыт\s+сталы|сталый\s+побыт|часовый\s+побыт|воссоединен|по\s+браку|на\s+гражданство|гражданств|obywatelstw|апелляц|аппеляц|odwołani|на\s+внж|подача\s+по\s+ип|децизия\s+по\s+ип)([^a-zа-яёіїў]|$)/i;
const RESIDENT_RX = /(резидент|rezydent|крес|кдрес|карт[ауы]\s+реза|на\s+реза)/i;

const PLANNED_DATE_RX =
  /(планир|планов|очікуван|ожидаем|ориентир|предполож|przewidyw|крайний\s+срок|срок\s+рассмотрен|обеща|должн[ао]?\s+быть|в\s+бумажке|термин\s+децизии\s+написали|до\s+\d{1,2}[./]\d{2}|закончилс[яа]\s+внж|старый\s+внж)/i;

const QUESTION_RX =
  /(подскажите|кто\s+знает|сколько\s+сейчас|сколько\s+обычно|кто\s+подавался|интересно|как\s+долго\s+ждут|а\s+правда\s+что|может\s+кто|подскажет|кто\s+у\s+[А-Я])/i;

const maxValidDate = new Date(Date.UTC(+maxDumpDate.slice(0, 4), +maxDumpDate.slice(5, 7) - 1, +maxDumpDate.slice(8, 10) + 1));

// Aggregate counters for 2025-2026 overall stats
let messages2025 = 0;
let messages2026 = 0;
const voivMentions = Object.fromEntries(Object.keys(VOIV_PATTERNS).map((k) => [k, 0]));
const topicMentions = Object.fromEntries(Object.keys(TOPIC_PATTERNS).map((k) => [k, 0]));
const monthly2026Map = {};

const records = {
  toCaseNumber: [],
  toBiometrics: [],
  toDecision: [],
  decisionToCard: [],
  submitToCard: [],
};

const userMilestones = new Map();

for (const rawMsg of messages) {
  if (rawMsg.type !== 'message') continue;
  const dateStr = (rawMsg.date || '').slice(0, 10);
  if (dateStr < '2025-01-01') continue;

  const year = dateStr.slice(0, 4);
  if (year === '2025') messages2025++;
  if (year === '2026') {
    messages2026++;
    const ym = dateStr.slice(0, 7);
    monthly2026Map[ym] = (monthly2026Map[ym] || 0) + 1;
  }

  const m = msgById.get(rawMsg.id);
  const text = m._text;
  if (!text) continue;

  for (const [v, rx] of Object.entries(VOIV_PATTERNS)) {
    if (rx.test(text)) voivMentions[v]++;
  }
  for (const [tp, rx] of Object.entries(TOPIC_PATTERNS)) {
    if (rx.test(text)) topicMentions[tp]++;
  }

  if (text.length < 25) continue;
  if (NON_RESIDENT_RX.test(text) && !RESIDENT_RX.test(text)) continue;
  const firstLine = text.split('\n')[0] || '';
  if (/(^|\s|#)(кчп|ксп|сталый|гражданство)\b/i.test(firstLine) && !RESIDENT_RX.test(firstLine)) {
    continue;
  }
  if (QUESTION_RX.test(text)) continue;

  const voiv = resolveVoiv(m);
  if (!voiv) continue;

  const msgDateObj = new Date(Date.UTC(+dateStr.slice(0, 4), +dateStr.slice(5, 7) - 1, +dateStr.slice(8, 10)));
  const uid = m.from_id || `anon-${m.id}`;
  const isMos2 = /mos\s*2|мос\s*2|#mos|#мос|через\s+мос|через\s+mos|праз\s+мос|в\s+мос/i.test(text);
  const snippet = text.slice(0, 260).replace(/\s+/g, ' ');

  const clauses = text
    .replace(/\r/g, '')
    .split(
      /\n|;|(?<=[.!])\s+|(?=(?:(?<![\d./-])\b\d{1,2}[./-]\d{1,2}(?:[./-]\d{2,4})?\b|(?<![\d./-])\b(?:0?[1-9]|1[0-2])\.202[0-7]\b|\b202[0-6]-\d{2}-\d{2}\b))|,\s*(?=(?:сегодня|вчера|отпечатки|децизия|карта|пластик|номер\s+дела|подача|в\s+(?:янв|фев|мар|апр|ма[йяе]|июн|июл|авг|сент|окт|ноя|дек)))/i,
    )
    .map((s) => s.trim())
    .filter(Boolean);

  let submitDt = null;
  let caseNumDt = null;
  let bioDt = null;
  let decisionDt = null;
  let cardDt = null;
  const maxCardDate = new Date(msgDateObj.getTime() + 65 * 86400000);

  for (const cl of clauses) {
    if (PLANNED_DATE_RX.test(cl)) continue;
    const dt = parseDateInClause(cl, msgDateObj);
    if (!dt) continue;

    // Card Ready / Picked Up / Scheduled Pickup (allowed up to +65d after msgDate)
    if (
      dt <= maxCardDate &&
      /(карт[ауы]\s+готов|готов[аы]?\s+карт|смс[а-я]*\s+.*карт[ауы]|забра[лв][аи]?\s*(?:сегодня\s+)?(?:свою\s+)?карт|получил[аи]?\s*(?:сегодня\s+)?(?:свою\s+)?карт|получен[иея]\s*карт|пластик\s+готов|забрал[аи]?\s*пластик|получил[аи]?\s*пластик|выдач[ауеи]\s*карт|выдали\s*карт|одбьор\S*\s*карт|одбор\S*\s*карт|odbi[oó]r\s*kart|карт[ауы]\s+на\s+руках|каб\s+забраць\s+карту|мейл\s+забрать\s+карт|карту\s+забрать|забрать\s+карт)/i.test(cl) &&
      !/(жду\s+карт|ждать\s+карт|сказали\s+ждать|через\s+\d+\s+мес|за\s+\d+-\d+\s+недел)/i.test(cl) &&
      !cardDt
    ) {
      cardDt = dt;
      continue;
    }

    if (dt > maxValidDate) continue;

    // Submission
    if (
      /(подач|подал[аи]?|подава|внёсек|вньосек|внесок|падач|зложил|отправил.*внес|выслал.*внес|złożył|kancelar|бюро\s+подавч)/i.test(cl) &&
      !/(заявку\s+на\s+личную|запись\s+на\s+подачу|записал[ась]*\s+на\s+личную|регистраци.*на\s+личную|планирую\s+пода|собираюсь\s+пода|хочу\s+пода|можно\s+пода|оригиналов\s+и\s+отпечат)/i.test(cl) &&
      !submitDt
    ) {
      submitDt = dt;
      continue;
    }

    // Case Number Assigned
    if (
      /(номер\s*дел|номер\s*справ|присвоен.*номер|присвоили\s*номер|дали\s*номер|прислали\s*номер|получил.*номер|sygnatur|код.*инпол|код.*приписан|появил.*в\s*инпол|статус.*zatwierdz|статус.*przyjęty)/i.test(cl) &&
      !/(не\s+дали|нет\s+номера|без\s+номера|жду\s+номер)/i.test(cl) &&
      !caseNumDt
    ) {
      caseNumDt = dt;
      continue;
    }

    // Biometrics
    if (
      /(отпечат|адбітк|биометр|пальц|відбитк)/i.test(cl) &&
      !/(вызов|приглашен|запис|письм|мейл|email|смс|жду\s+отпечат|нет\s+вызова|до\s+сих\s+пор)/i.test(cl) &&
      !bioDt
    ) {
      bioDt = dt;
      continue;
    }

    // Decision Issued / Ready
    if (
      /(позитив|положительн|децизи|децизі|дэцыз|решени|рішен|decyzj.*podpisan|zako[nń]czenie\s*post[eę]powania|одобрили|смс\s+о\s+дециз|смс\s+дециз|смск[ау]?\s+на\s+отбор|отбор\s+дециз|отбер\s+дециз|отбёр\s+дециз)/i.test(cl) &&
      !/(жду\s+дециз|нет\s+дециз|без\s+дециз|отказ)/i.test(cl) &&
      !decisionDt
    ) {
      decisionDt = dt;
      continue;
    }
  }

  // Record same-message verified pairs
  if (submitDt && caseNumDt && caseNumDt >= submitDt) {
    const days = Math.round((caseNumDt - submitDt) / 86400000);
    if (days >= 1 && days <= 240) {
      records.toCaseNumber.push({ uid, voiv, days, isMos2, date: dateStr, src: 'singleMsg', snippet });
    }
  }
  if (submitDt && bioDt && bioDt > submitDt) {
    const days = Math.round((bioDt - submitDt) / 86400000);
    if (days >= 5 && days <= 360) {
      records.toBiometrics.push({ uid, voiv, days, isMos2, date: dateStr, src: 'singleMsg', snippet });
    }
  }
  if (submitDt && decisionDt && decisionDt > submitDt) {
    const days = Math.round((decisionDt - submitDt) / 86400000);
    if (days >= 40 && days <= 1200) {
      records.toDecision.push({ uid, voiv, days, isMos2, date: dateStr, src: 'singleMsg', snippet });
    }
  }
  if (decisionDt && cardDt && cardDt >= decisionDt) {
    const days = Math.round((cardDt - decisionDt) / 86400000);
    if (days >= 4 && days <= 180) {
      records.decisionToCard.push({ uid, voiv, days, isMos2, date: dateStr, src: 'singleMsg', snippet });
    }
  }
  if (submitDt && cardDt && cardDt > submitDt) {
    const days = Math.round((cardDt - submitDt) / 86400000);
    if (days >= 45 && days <= 1300) {
      records.submitToCard.push({ uid, voiv, days, isMos2, date: dateStr, src: 'singleMsg', snippet });
    }
  }

  // Collect strict first-person milestones with msgDate for chronological cross-message stitching
  if (
    m.from_id &&
    !/\?/.test(text) &&
    !/(друг|подруг|знаком|клиент|жена|муж|ребен|сын|дочь|малого|нашла\s+кейс|коллег|сосед|тем\s+у\s+кого|по\s+факту\s+сейчас|проект[ы]?\s+дециз)/i.test(text)
  ) {
    const key = `${m.from_id}__${voiv}`;
    if (!userMilestones.has(key)) userMilestones.set(key, { uid: m.from_id, voiv });
    const um = userMilestones.get(key);
    if (submitDt && !um.submit && submitDt <= msgDateObj) {
      um.submit = { dt: submitDt, msgDate: msgDateObj, isMos2, date: dateStr, snippet };
    }
    if (caseNumDt && !um.caseNum && caseNumDt <= msgDateObj) {
      um.caseNum = { dt: caseNumDt, msgDate: msgDateObj, isMos2, date: dateStr, snippet };
    }
    if (bioDt && !um.bio && bioDt <= msgDateObj) {
      um.bio = { dt: bioDt, msgDate: msgDateObj, isMos2, date: dateStr, snippet };
    }
    if (decisionDt && !um.decision && decisionDt <= msgDateObj) {
      um.decision = { dt: decisionDt, msgDate: msgDateObj, isMos2, date: dateStr, snippet };
    }
    if (cardDt && !um.card) {
      um.card = { dt: cardDt, msgDate: msgDateObj, isMos2, date: dateStr, snippet };
    }
  }
}

// Chronologically validated cross-message stitching
for (const um of userMilestones.values()) {
  if (um.submit && um.caseNum && um.caseNum.msgDate >= um.submit.msgDate && um.caseNum.dt >= um.submit.dt) {
    const days = Math.round((um.caseNum.dt - um.submit.dt) / 86400000);
    if (days >= 1 && days <= 240) {
      records.toCaseNumber.push({
        uid: um.uid, voiv: um.voiv, days, isMos2: um.submit.isMos2 || um.caseNum.isMos2,
        date: um.caseNum.date, src: 'crossMsg',
        snippet: `[S ${um.submit.date}] ${um.submit.snippet.slice(0, 85)} || [N ${um.caseNum.date}] ${um.caseNum.snippet.slice(0, 85)}`,
      });
    }
  }
  if (um.submit && um.bio && um.bio.msgDate >= um.submit.msgDate && um.bio.dt > um.submit.dt) {
    const days = Math.round((um.bio.dt - um.submit.dt) / 86400000);
    if (days >= 7 && days <= 360) {
      records.toBiometrics.push({
        uid: um.uid, voiv: um.voiv, days, isMos2: um.submit.isMos2 || um.bio.isMos2,
        date: um.bio.date, src: 'crossMsg',
        snippet: `[S ${um.submit.date}] ${um.submit.snippet.slice(0, 85)} || [B ${um.bio.date}] ${um.bio.snippet.slice(0, 85)}`,
      });
    }
  }
  if (um.submit && um.decision && um.decision.msgDate >= um.submit.msgDate && um.decision.dt > um.submit.dt) {
    const days = Math.round((um.decision.dt - um.submit.dt) / 86400000);
    // Stricter minimum (60 days) for cross-message stitched decisions to eliminate false matches
    if (days >= 60 && days <= 1200) {
      records.toDecision.push({
        uid: um.uid, voiv: um.voiv, days, isMos2: um.submit.isMos2 || um.decision.isMos2,
        date: um.decision.date, src: 'crossMsg',
        snippet: `[S ${um.submit.date}] ${um.submit.snippet.slice(0, 85)} || [D ${um.decision.date}] ${um.decision.snippet.slice(0, 85)}`,
      });
    }
  }
  if (um.decision && um.card && um.card.msgDate >= um.decision.msgDate && um.card.dt >= um.decision.dt) {
    const days = Math.round((um.card.dt - um.decision.dt) / 86400000);
    if (days >= 4 && days <= 180) {
      records.decisionToCard.push({
        uid: um.uid, voiv: um.voiv, days, isMos2: um.decision.isMos2,
        date: um.card.date, src: 'crossMsg',
        snippet: `[D ${um.decision.date}] ${um.decision.snippet.slice(0, 85)} || [C ${um.card.date}] ${um.card.snippet.slice(0, 85)}`,
      });
    }
  }
  if (um.submit && um.card && um.card.msgDate >= um.submit.msgDate && um.card.dt > um.submit.dt) {
    const days = Math.round((um.card.dt - um.submit.dt) / 86400000);
    if (days >= 60 && days <= 1300) {
      records.submitToCard.push({
        uid: um.uid, voiv: um.voiv, days, isMos2: um.submit.isMos2,
        date: um.card.date, src: 'crossMsg',
        snippet: `[S ${um.submit.date}] ${um.submit.snippet.slice(0, 85)} || [C ${um.card.date}] ${um.card.snippet.slice(0, 85)}`,
      });
    }
  }
}

function dedupe(arr) {
  const map = new Map();
  for (const r of arr) {
    const key = `${r.uid}__${r.voiv}`;
    const prev = map.get(key);
    if (!prev || (r.src === 'singleMsg' && prev.src !== 'singleMsg') || (r.src === prev.src && r.date > prev.date)) {
      map.set(key, r);
    }
  }
  return Array.from(map.values());
}

const deduped = {
  toCaseNumber: dedupe(records.toCaseNumber),
  toBiometrics: dedupe(records.toBiometrics),
  toDecision: dedupe(records.toDecision),
  decisionToCard: dedupe(records.decisionToCard),
  submitToCard: dedupe(records.submitToCard),
};

const median = (arr) => {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : +((s[mid - 1] + s[mid]) / 2).toFixed(1);
};

function summarizeStage(arr, unit = 'days') {
  const byV = {};
  for (const r of arr) {
    if (!byV[r.voiv]) byV[r.voiv] = [];
    byV[r.voiv].push(r);
  }
  return Object.entries(byV)
    .map(([voivodeship, list]) => {
      const vals = list.map((x) => (unit === 'months' ? +(x.days / 30.44).toFixed(1) : x.days));
      const mos2Cases = list.filter((x) => x.isMos2).length;
      return {
        voivodeship,
        sampleCases: list.length,
        median: median(vals),
        min: Math.min(...vals),
        max: Math.max(...vals),
        ...(mos2Cases > 0 ? { mos2Cases } : {}),
      };
    })
    .sort((a, b) => b.sampleCases - a.sampleCases || a.median - b.median);
}

const toCaseNumberDays = summarizeStage(deduped.toCaseNumber, 'days');
const toBiometricsDays = summarizeStage(deduped.toBiometrics, 'days');
const toDecisionMonths = summarizeStage(deduped.toDecision, 'months');
const decisionToCardDays = summarizeStage(deduped.decisionToCard, 'days');
const submitToCardMonths = summarizeStage(deduped.submitToCard, 'months');

const uniqueUsers = new Set([
  ...deduped.toCaseNumber,
  ...deduped.toBiometrics,
  ...deduped.toDecision,
  ...deduped.decisionToCard,
  ...deduped.submitToCard,
].map((x) => x.uid)).size;

const voivodeshipsWithTimelineData = Array.from(
  new Set([
    ...toCaseNumberDays,
    ...toBiometricsDays,
    ...toDecisionMonths,
    ...decisionToCardDays,
    ...submitToCardMonths,
  ].map((x) => x.voivodeship)),
);

const totalStageObservations =
  deduped.toCaseNumber.length +
  deduped.toBiometrics.length +
  deduped.toDecision.length +
  deduped.decisionToCard.length +
  deduped.submitToCard.length;

// Voivodeship discussion activity (top 8 + any others with timeline data)
const coreActivityVoivs = Array.from(
  new Set([
    'mazowieckie',
    'malopolskie',
    'dolnoslaskie',
    'pomorskie',
    'wielkopolskie',
    'lodzkie',
    'podlaskie',
    'slaskie',
    ...voivodeshipsWithTimelineData,
  ]),
);
const totalVoivHits = coreActivityVoivs.reduce((acc, v) => acc + (voivMentions[v] || 0), 0);
const voivodeshipActivity = coreActivityVoivs
  .map((voivodeship) => ({
    voivodeship,
    mentions: voivMentions[voivodeship] || 0,
    sharePercent: totalVoivHits ? Math.max(1, Math.round(((voivMentions[voivodeship] || 0) / totalVoivHits) * 100)) : 0,
  }))
  .filter((v) => v.mentions > 0)
  .sort((a, b) => b.mentions - a.mentions);

const TOPIC_LABELS_EN = {
  urzad: 'Urząd, biometrics, wezwanie, e-Doręczenia & timelines',
  income: 'Income (1,010 / 823 PLN), PIT, ZUS US-7 & JDG',
  mos: 'MOS 2.0, form fields, UPO & formal defects',
  stay: '5-year stay, absences, studies & COVID-19',
  language: 'Polish language B1, exam & certificate',
  payments: '640 / 100 PLN fees & non-refundability',
};
const MONTH_LABELS_EN = {
  '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr', '05': 'May', '06': 'Jun',
  '07': 'Jul', '08': 'Aug', '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec',
};

const totalTopicHits = Object.values(topicMentions).reduce((a, b) => a + b, 0);
const topTopics = Object.entries(topicMentions)
  .map(([id, mentions]) => ({
    id: `topic-${id}`,
    label: { ru: TOPIC_LABELS[id], en: TOPIC_LABELS_EN[id] },
    mentions,
    sharePercent: totalTopicHits ? Math.round((mentions / totalTopicHits) * 100) : 0,
  }))
  .sort((a, b) => b.mentions - a.mentions);

const monthly2026 = Object.entries(monthly2026Map)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([month, count], idx, arr) => {
    const mm = month.slice(5, 7);
    const suffix = idx === arr.length - 1 ? '*' : '';
    return {
      month,
      label: {
        ru: `${MONTH_LABELS_RU[mm] || mm}${suffix}`,
        en: `${MONTH_LABELS_EN[mm] || mm}${suffix}`,
      },
      messages: count,
    };
  });

const dataset = {
  isPocMock: false,
  periodLabel: {
    ru: 'Реальные данные сообщества: январь 2025 – декабрь 2026',
    en: 'Real Community Data: Jan 2025 – Dec 2026',
  },
  generatedAt: maxDumpDate,
  messagesAnalyzed2025_2026: messages2025 + messages2026,
  messages2025,
  messages2026,
  uniqueUsersWithTimelines: uniqueUsers,
  totalStageObservations,
  voivodeshipsWithDataCount: voivodeshipsWithTimelineData.length,
  overallDecisionMedianMonths: median(deduped.toDecision.map((x) => +(x.days / 30.44).toFixed(1))),
  toCaseNumberDays,
  toBiometricsDays,
  toDecisionMonths,
  decisionToCardDays,
  submitToCardMonths,
  voivodeshipActivity,
  topTopics,
  monthly2026,
};

if (auditPath) {
  fs.writeFileSync(
    auditPath,
    JSON.stringify(
      {
        dataset,
        audit: {
          toCaseNumber: deduped.toCaseNumber,
          toBiometrics: deduped.toBiometrics,
          toDecision: deduped.toDecision,
          decisionToCard: deduped.decisionToCard,
          submitToCard: deduped.submitToCard,
        },
      },
      null,
      2,
    ),
  );
  console.log(`Audit written to ${auditPath}`);
}

if (shouldWrite) {
  const targetFile = path.join(repoRoot, 'src', 'data', 'stats.ts');
  const content = `import type { StatsDataset } from '../types/content';

/**
 * Real, strictly anonymized multi-stage statistics computed from 2025–2026
 * community messages via scripts/extract-stats.mjs (2024 pre-reform messages excluded).
 * Contains zero user identifiers, zero message IDs, zero quotes, and zero Telegram links.
 */
export const statsDataset: StatsDataset = ${JSON.stringify(dataset, null, 2)};
`;
  fs.writeFileSync(targetFile, content, 'utf8');
  console.log(`Updated ${targetFile}`);
}

console.log(
  JSON.stringify(
    {
      messagesAnalyzed2025_2026: dataset.messagesAnalyzed2025_2026,
      uniqueUsersWithTimelines: dataset.uniqueUsersWithTimelines,
      totalStageObservations: dataset.totalStageObservations,
      voivodeshipsWithDataCount: dataset.voivodeshipsWithDataCount,
      overallDecisionMedianMonths: dataset.overallDecisionMedianMonths,
      toCaseNumberDays,
      toBiometricsDays,
      toDecisionMonths,
      decisionToCardDays,
      submitToCardMonths,
    },
    null,
    2,
  ),
);
