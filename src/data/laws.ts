import type { EligibilityCriterion, LawArticle } from '../types/content';

export const eligibilityCriteria: EligibilityCriterion[] = [
  {
    id: 'crit-stay-5y',
    articleRef: 'Art. 211 & Art. 212',
    title: {
      ru: '5 лет легального и непрерывного пребывания в Польше на дату подачи',
      en: '5 years of legal, continuous residence in Poland on the date of filing',
    },
    details: {
      ru: 'Учёба в польском вузе по визе/ВНЖ с целью обучения засчитывается на 50% (1:2); ожидание карт «на штампе» (Art. 108) идёт 1:1 при положительной децизии; 0% для временной защиты (PESEL UKR), полицеальной школы/курсов как цели пребывания, сезонной работы и делегирования.',
      en: 'University studies on a student visa/permit count at 50% (1:2); waiting for a residence card “on the stamp” (Art. 108) counts 1:1 if the decision was positive; 0% for temporary protection (PESEL UKR), post-secondary/language schools as the stay purpose, seasonal work, and foreign secondment.',
    },
    linkedLawId: 'art-212-stay-absences',
  },
  {
    id: 'crit-absences',
    articleRef: 'Art. 195 ust. 4',
    title: {
      ru: 'Соблюдение лимитов выездов за пределы Польши',
      en: 'Compliance with limits on absences outside Poland',
    },
    details: {
      ru: 'Ни один разовый выезд не дольше 6 месяцев, а сумма всех выездов за 5-летний расчётный период (включая поездки внутри Шенгена) — не более 10 месяцев (~300 дней), кроме строго подтверждённых исключений.',
      en: 'No single trip outside Poland may exceed 6 months, and total absences over the 5-year qualifying period (including Schengen trips) may not exceed 10 months (~300 days), except for strictly documented statutory exceptions.',
    },
    linkedLawId: 'art-212-stay-absences',
  },
  {
    id: 'crit-income',
    articleRef: 'Art. 211 ust. 1–2',
    title: {
      ru: 'Стабильный и регулярный доход за последние 3 года (36 месяцев)',
      en: 'Stable and regular income for the last 3 years (36 months)',
    },
    details: {
      ru: 'Каждый месяц в течение 3 лет до подачи и до дня вынесения децизии (или 2 года для переехавших по Blue Card из другой страны ЕС по Art. 212 ust. 1 pkt 1). Порог нетто с 2025 г.: 1 010 zł/мес. на одного или 823 zł/мес. на каждого члена семьи (аренда сверх порога не вычитается).',
      en: 'Every month during the 3 years prior to filing and through the decision date (or 2 years for Blue Card holders transferring from another EU Member State under Art. 212 ust. 1 pkt 1). Net threshold since 2025: 1,010 PLN/mo. for a single applicant or 823 PLN/mo. per family member (rent is not deducted on top).',
    },
    linkedLawId: 'art-211-criteria',
  },
  {
    id: 'crit-insurance',
    articleRef: 'Art. 211 ust. 1 pkt 2',
    title: {
      ru: 'Действующее медицинское страхование в Польше',
      en: 'Valid health insurance in Poland',
    },
    details: {
      ru: 'Государственное NFZ (ZUS свой, приписка к супругу через ZUS ZCNA или добровольный NFZ) либо коммерческий полис, прямо покрывающий лечение и госпитализацию на территории Польши.',
      en: 'Public NFZ coverage (your own ZUS, spouse coverage via ZUS ZCNA, or voluntary NFZ) or a private health insurance policy explicitly covering treatment and hospitalization in Poland.',
    },
    linkedLawId: 'art-211-criteria',
  },
  {
    id: 'crit-language-b1',
    articleRef: 'Art. 211 ust. 3 & Art. 11a',
    title: {
      ru: 'Подтверждённое знание польского языка минимум на уровне B1',
      en: 'Confirmed Polish language proficiency at least at B1 level',
    },
    details: {
      ru: 'Государственный сертификат B1+ (certyfikatpolski.pl), диплом польского вуза с польским языком обучения либо свидетельство окончания польской школы (podstawowa / liceum / technikum). Дети до 16 лет на дату подачи освобождены (Art. 211 ust. 3b).',
      en: 'Official state certificate B1+ (certyfikatpolski.pl), diploma from a Polish-taught university program in Poland, or graduation certificate from a Polish school (podstawowa / liceum / technikum). Children under 16 on the filing date are exempt (Art. 211 ust. 3b).',
    },
    linkedLawId: 'art-211-language-b1',
  },
  {
    id: 'crit-housing',
    articleRef: 'Tytuł prawny do lokalu',
    title: {
      ru: 'Подтверждённое право пользования жильём в Польше',
      en: 'Confirmed legal title to housing in Poland',
    },
    details: {
      ru: 'Действующий договор аренды (umowa najmu), право собственности (akt notarialny / księga wieczysta) или договор безвозмездного пользования (umowa użyczenia). Сам meldunek не обязателен и не заменяет договор.',
      en: 'A valid lease agreement (umowa najmu), property deed (akt notarialny / księga wieczysta), or lending agreement (umowa użyczenia). Address registration (meldunek) alone is neither mandatory nor a substitute for a housing contract.',
    },
    linkedLawId: 'art-211-criteria',
  },
  {
    id: 'crit-presence-mos',
    articleRef: 'Art. 213–214 & Dz.U. 2026 poz. 487',
    title: {
      ru: 'Личное пребывание в Польше, отсутствие исключений и подача через MOS 2.0',
      en: 'Physical presence in Poland, no exclusions, and electronic filing in MOS 2.0',
    },
    details: {
      ru: 'Легальное и физическое нахождение в Польше на дату подачи (не на исключённом статусе вроде PESEL UKR), отсутствие угрозы безопасности/правопорядку (проверка SG / ABW / Policja), электронная подача через MOS 2.0 и оплата невозвратного сбора 640 zł.',
      en: 'Legal physical presence in Poland on the filing date (not on an excluded basis such as PESEL UKR), no security/public-order disqualifications (SG / ABW / Police checks), electronic filing via MOS 2.0, and payment of the non-refundable 640 PLN stamp duty.',
    },
    linkedLawId: 'mos-mandatory-2026',
  },
];

export const lawArticles: LawArticle[] = [
  {
    id: 'art-211-criteria',
    articleCode: 'Art. 211 ust. 1–2 Ustawy z dnia 12 grudnia 2013 r. o cudzoziemcach',
    title: {
      ru: 'Основные условия получения статуса долгосрочного резидента ЕС',
      en: 'Core Statutory Requirements for the EU Long-Term Resident Permit',
    },
    polishOriginalText:
      'Art. 211 ust. 1: Zezwolenia na pobyt rezydenta długoterminowego UE udziela się cudzoziemcowi na czas nieoznaczony, na jego wniosek, jeżeli przebywa na terytorium Rzeczypospolitej Polskiej legalnie i nieprzerwanie co najmniej przez 5 lat bezpośrednio przed złożeniem wniosku i spełnia łącznie warunki: (1) posiada źródło stabilnego i regularnego dochodu wystarczającego na pokrycie kosztów utrzymania siebie i członków rodziny pozostających na jego utrzymaniu; (2) posiada ubezpieczenie zdrowotne; (3) posiada potwierdzoną znajomość języka polskiego (min. B1). Ust. 2: Wymóg dochodu dotyczy 3 lat bezpośrednio przed złożeniem wniosku (albo 2 lat w przypadku cudzoziemca, o którym mowa w art. 212 ust. 1 pkt 1 — mobilność Niebieskiej Karty UE).',
    officialSummary: {
      ru: 'Разрешение выдаётся бессрочно по заявлению иностранца, который легально и непрерывно находился в Польше не менее 5 лет непосредственно перед подачей и одновременно имеет: (1) стабильный и регулярный доход за 3 года до подачи (или 2 года в случае переезда с Blue Card из другой страны ЕС по Art. 212 ust. 1 pkt 1), достаточный для содержания себя и иждивенцев; (2) медицинское страхование; (3) подтверждённое знание польского языка (мин. B1).',
      en: 'The permit is granted indefinitely upon application to a foreigner who has resided legally and continuously in Poland for at least 5 years immediately prior to filing and simultaneously holds: (1) a stable and regular source of income for the last 3 years (or 2 years for EU Blue Card mobility under Art. 212 ust. 1 pkt 1) sufficient to support themselves and dependent family members; (2) health insurance; (3) confirmed Polish language proficiency (at least B1).',
    },
    humanExplanation: {
      ru: 'Нужно одновременно выполнить все 5 критериев: ровно 5 лет легального непрерывного пребывания на день подачи в MOS, стабильный польский доход за последние 36 месяцев (или 24 месяца при переезде по Blue Card из другой страны ЕС) + на весь период рассмотрения, медстраховка, язык B1+ и право на жильё. С 1 января 2025 года действующий порог нетто: 1 010 zł для одиночки и 823 zł на каждого члена семьи (например, на троих — 2 469 zł нетто в месяц). Аренда жилья сверх этого порога не вычитается.',
      en: 'You must meet all 5 requirements simultaneously: a full 5 years of legal continuous stay on the MOS filing date, stable Polish income for the last 36 months (or 24 months when transferring via EU Blue Card from another EU country) plus throughout processing, health insurance, Polish B1+, and legal housing title. Since January 1, 2025, the net thresholds are 1,010 PLN/mo. for a single person and 823 PLN/mo. per family member (e.g., 2,469 PLN net/mo. for a family of 3). Rent is not deducted on top of these thresholds.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'ISAP — Ustawa o cudzoziemcach (Dz.U. 2013 poz. 1650)',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20130001650',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'MOS — Информация о резиденте ЕС',
          en: 'MOS — EU Long-Term Resident Information',
        },
        url: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-211-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Инспекторы оценивают именно ежемесячную регулярность дохода (1 010 / 823 zł нетто каждый месяц за 36 месяцев), а не просто высокую годовую сумму в PIT. Один пустой месяц обычно прощают, 2 месяца — зона риска, 3 и более — частая причина отказа.',
          en: 'Caseworkers verify monthly income regularity (1,010 / 823 PLN net every month over 36 months), not just a high annual PIT total. One empty month usually passes, 2 months is risky, and 3+ months without qualifying income frequently lead to refusal.',
        },
        topicTag: 'income',
      },
      {
        id: 'cn-211-2',
        period: { ru: 'I кв. 2026', en: '2026 Q1' },
        summary: {
          ru: 'Если в доходе используется договор ренты (umowa renty) даже между близкими родственниками, уженды на практике требуют подтверждение регистрации этого договора в налоговой через формуляр SD-Z2.',
          en: 'When using an annuity/allowance contract (umowa renty) even between close relatives, offices in practice ask for proof that the contract was registered with the tax office via form SD-Z2.',
        },
        topicTag: 'income',
      },
      {
        id: 'cn-211-3',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        voivodeship: 'wielkopolskie',
        summary: {
          ru: 'При подаче на основании дохода супруга и совместного PIT за 3–5 лет дела обычно проходят успешно, однако в отдельных воеводствах (например, в Познани) инспекторы стали пристальнее проверять наличие личного источника дохода — уточняйте актуальную практику своего уженда.',
          en: 'Applications relying on a spouse’s income and joint PIT returns over 3–5 years generally succeed, though in some voivodeships (e.g., Poznań) inspectors have scrutinized personal income more closely — check your local office’s current practice.',
        },
        topicTag: 'income',
      },
    ],
    tags: ['core', 'income', 'stay5y'],
  },
  {
    id: 'art-212-stay-absences',
    articleCode: 'Art. 212 & Art. 195 ust. 4 Ustawy o cudzoziemcach',
    title: {
      ru: 'Подсчёт 5 лет непрерывного пребывания, учёба 50% и лимиты выездов',
      en: 'Calculating 5 Years of Continuous Stay, 50% Study Rule & Absence Limits',
    },
    polishOriginalText:
      'Art. 212 ust. 1–2: Do 5-letniego okresu pobytu zalicza się łączny okres legalnego pobytu na terytorium UE (w przypadku posiadaczy Niebieskiej Karty UE, pod warunkiem co najmniej 2 lat pobytu w Polsce bezpośrednio przed złożeniem wniosku) oraz połowę okresu pobytu na podstawie wizy lub zezwolenia wydanego w celu odbycia studiów. Art. 195 ust. 4: Pobyt uważa się za nieprzerwany, jeżeli żadna z przerw nie była dłuższa niż 6 miesięcy i wszystkie przerwy nie przekroczyły łącznie 10 miesięcy w okresie 5 lat.',
    officialSummary: {
      ru: 'Пребывание признаётся непрерывным, если ни один выезд за пределы Польши не превышал 6 месяцев, а сумма всех выездов за 5-летний период не превышала 10 месяцев (кроме строго оговорённых исключений). Пребывание по учёбе в вузе засчитывается на 50%. При наличии Blue Card в других странах ЕС возможен суммарный зачёт при условии последних 2 лет в Польше.',
      en: 'Stay is considered continuous if no single absence from Poland exceeded 6 months and total absences within the 5-year period did not exceed 10 months (save for strictly defined exceptions). University study stays count at 50%. EU Blue Card holders may aggregate stays across other EU states provided the last 2 years were spent in Poland.',
    },
    humanExplanation: {
      ru: 'Считайте все поездки за пределы Польши за 5 лет до даты подачи в MOS: максимум 6 месяцев за одну поездку и 10 месяцев суммарно (~300 дней). Если вы учитываете годы учёбы (50%), фактический горизонт проверки уходит глубже 5 календарных лет — проверяйте выезды за весь этот период. Подаваться «заранее, пока рассмотрят» нельзя: 5 лет должны быть на день подачи.',
      en: 'Count every trip outside Poland during the 5 years before your MOS filing date: max 6 months per single trip and max 10 months total (~300 days). If you count university study years (50%), the qualifying lookback window stretches beyond 5 calendar years — check absences across that entire span. You cannot file early expecting the 5 years to accrue while waiting: 5 full years must be met on the filing date.',
    },
    changeNotice: {
      ru: 'В 2025–2026 годах уточнены правила зачёта отдельных оснований пребывания (включая переходные статусы и мобильность по Blue Card). Не опирайтесь на разъяснения 2023–2024 годов — сверяйте конкретно ваше основание по актуальной редакции Art. 212.',
      en: 'In 2025–2026, counting rules for specific stay grounds (including transitional statuses and Blue Card mobility) were refined. Do not rely on 2023–2024 blog posts — verify your specific status against the current wording of Art. 212.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 195 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-195',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'WUW Poznań — Гид по зачёту 5 лет (RU)',
          en: 'WUW Poznań — 5-Year Stay Counting Guide',
        },
        url: 'https://migrant.poznan.uw.gov.pl/ru/wskazowki/proverte-kakim-obrazom-vashe-prebyvanie-v-polshe-budet-vklyucheno-v-5-letniy-period',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-212-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Если штампы в паспорте нечёткие или забылись даты перелётов, участники запрашивают официальную историю пересечений внешней границы в Straż Graniczna и готовят подробную таблицу всех поездок с указанием стран и целей.',
          en: 'If passport stamps are faded or old flight dates are unclear, applicants request an official external border-crossing history from Straż Graniczna and attach a detailed table of all trips with destinations and purposes.',
        },
        topicTag: 'absences',
      },
      {
        id: 'cn-212-2',
        period: { ru: 'II кв. 2026', en: '2026 Q2' },
        summary: {
          ru: 'При зачёте периодов на ковидном продлении виз и карт (2020–2023) полезно прямо ссылаться в пояснении на закон Dz.U. 2020 poz. 374 — это снимает вопросы инспектора о непрерывности легального пребывания.',
          en: 'When counting COVID-extended visa/card periods (2020–2023), citing Dz.U. 2020 poz. 374 directly in your cover note prevents inspector questions about continuous legal stay.',
        },
        topicTag: 'stay5y',
      },
    ],
    tags: ['stay5y', 'absences', 'study', 'blueCard'],
  },
  {
    id: 'art-211-language-b1',
    articleCode: 'Art. 211 ust. 3 Ustawy o cudzoziemcach & Art. 11a Ustawy o języku polskim',
    title: {
      ru: 'Подтверждение знания польского языка (уровень не ниже B1)',
      en: 'Proof of Polish Language Proficiency (Minimum B1 Level)',
    },
    polishOriginalText:
      'Art. 211 ust. 3: Znajomość języka polskiego potwierdza się jednym z dokumentów: (1) urzędowym poświadczeniem znajomości języka polskiego, o którym mowa w art. 11a ustawy o języku polskim, na poziomie biegłości językowej co najmniej B1; (2) świadectwem ukończenia w RP szkoły lub uczelni z wykładowym językiem polskim (zgodnie z aktualnym brzmieniem ustawy); (3) świadectwem ukończenia szkoły lub uczelni z wykładowym językiem polskim za granicą.',
    officialSummary: {
      ru: 'Знание польского языка на уровне минимум B1 подтверждается государственным сертификатом (Art. 11a Закона о польском языке) либо признаваемым законом свидетельством/дипломом об окончании школы или вуза с польским языком обучения.',
      en: 'Polish proficiency at least at B1 level is confirmed by an official state certificate (Art. 11a of the Polish Language Act) or a statutorily recognized graduation diploma/certificate from a school or university taught in Polish.',
    },
    humanExplanation: {
      ru: 'Самые надёжные и бесспорные варианты в 2026 году — государственный сертификат B1/B2/C1 (certyfikatpolski.pl) либо диплом польского вуза с обучением на польском языке. Сертификаты частных курсов НЕ принимаются. Экзамен на B1 стоит планировать минимум за 6–9 месяцев до подачи: сама проверка и выдача сертификата нередко занимают 3–5 месяцев.',
      en: 'The safest, indisputable options in 2026 are the official state B1/B2/C1 certificate (certyfikatpolski.pl) or a diploma from a Polish-taught university program in Poland. Private language-school certificates are NOT accepted. Plan your B1 exam at least 6–9 months ahead: grading and issuing the paper certificate often take 3–5 months.',
    },
    changeNotice: {
      ru: 'После изменений 2025 года перечень признаваемых школьных свидетельств (в частности, полицеальных школ) был ужесточён. Не опирайтесь на советы 2024 года «быстро окончить полицеальную школу ради B1» — сверяйте актуальный список на дату подачи.',
      en: 'Following the 2025 amendments, eligible school certificates (notably post-secondary szkoły policealne) were restricted. Do not follow outdated 2024 advice about using a policealna diploma for B1 — verify current statutory eligibility.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 11a Ustawy o języku polskim',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/jezyk-polski-16854899/art-11-a',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'certyfikatpolski.pl — Расписание сессий и регистрация',
          en: 'certyfikatpolski.pl — Exam Schedule & Registration',
        },
        url: 'https://certyfikatpolski.pl/rejestracja-na-egzamin/',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'certyfikatpolski.pl — Выдача сертификата без экзамена',
          en: 'certyfikatpolski.pl — Certificate Without Exam',
        },
        url: 'https://certyfikatpolski.pl/wydawanie-certyfikatu-bez-egzaminu/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-b1-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'Реальный срок ожидания результатов и сертификата B1 в 2026 году часто составляет 3–4,5 месяца (например, экзамен в конце апреля — результат в начале сентября). На сам экзамен обязательно брать действующий загранпаспорт (карта побыту не заменяет его).',
          en: 'Actual wait time from B1 exam day to receiving the certificate in 2026 is typically 3–4.5 months (e.g., late-April exam → early-September result). Bring your valid passport to the exam (a residence card is not accepted as a substitute).',
        },
        topicTag: 'language',
      },
      {
        id: 'cn-b1-2',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        summary: {
          ru: 'Многие успешно сдают государственный B1 без дорогих курсов, прорешав официальные тесты прошлых лет с сайта certyfikatpolski.pl. Если податься до получения бумажного сертификата, его придётся срочно досылать на wezwanie — безопаснее иметь документ на руках.',
          en: 'Many applicants pass the state B1 exam without expensive prep courses by practicing past official papers from certyfikatpolski.pl. Filing before you hold the paper certificate risks a tight wezwanie deadline — it is safer to wait until the document arrives.',
        },
        topicTag: 'language',
      },
    ],
    tags: ['languageB1', 'changes2025'],
  },
  {
    id: 'mos-mandatory-2026',
    articleCode: 'Art. 225h & Art. 222d Ustawy o cudzoziemcach · Dz.U. 2026 poz. 487',
    title: {
      ru: 'Обязательная электронная подача в MOS 2.0, подписание и отсчёт сроков',
      en: 'Mandatory Electronic Filing in MOS 2.0, Signing & Statutory Deadlines',
    },
    polishOriginalText:
      'Dz.U. 2026 poz. 487 (Rozporządzenie MSWiA z dnia 3 kwietnia 2026 r.): określa wzór wniosku elektronicznego w systemie MOS, wymogi dotyczące fotografii, odwzorowań cyfrowych załączników oraz pobierania odcisków linii papilarnych. Art. 225h: W przypadku nieopatrzenia wniosku kwalifikowanym podpisem elektronicznym, podpisem osobistym lub podpisem zaufanym, dane i informacje usuwa się. Art. 222d: Termin rozpatrzenia sprawy biegnie od dnia złożenia wniosku niezwierającego braków formalnych (w tym po złożeniu odcisków) lub ich uzupełnienia.',
    officialSummary: {
      ru: 'С 2026 года заявления на долгосрочного резидента ЕС подаются исключительно электронно через систему MOS 2.0 (wnioskimos.cudzoziemcy.gov.pl). Неподписанный черновик (без Profil Zaufany / квалифицированной или личной подписи) удаляется (Art. 225h). Законный срок рассмотрения начинает течь после устранения всех формальных пробелов, включая сдачу биометрии (Art. 222d).',
      en: 'Since 2026, EU Long-Term Resident applications must be submitted exclusively electronically via MOS 2.0 (wnioskimos.cudzoziemcy.gov.pl). Unsigned drafts (lacking Profil Zaufany, qualified e-signature, or e-Dowód) are deleted (Art. 225h). The statutory processing clock begins only after all formal defects — including biometrics — are cleared (Art. 222d).',
    },
    humanExplanation: {
      ru: 'Бумажные анкеты по почте и «подача в окошко» для новых дел ушли в прошлое. Сейчас заявление создаётся, подписывается Profil Zaufany и отправляется онлайн в MOS 2.0. Не пугайтесь статуса «ZATWIERDZONY Z BRAKAMI FORMALNYMI» — это стандартный статус до личной сдачи отпечатков пальцев. По Art. 222d «часики» официального срока рассмотрения включаются после биометрии и закрытия формальных браков.',
      en: 'Paper postal applications and walk-in counter filings are gone for new cases. You now fill, sign with Profil Zaufany, and submit online in MOS 2.0. Do not panic at the status “ZATWIERDZONY Z BRAKAMI FORMALNYMI” — that is normal until you give fingerprints in person. Under Art. 222d, the official statutory decision clock starts after biometrics and formal defect clearance.',
    },
    changeNotice: {
      ru: 'Любые гайды 2024 года про отправку бумажного заявления через Poczta Polska с ZPO в последний день визы больше НЕ действуют для новых подач в 2026 году.',
      en: 'Any 2024 guide about mailing a paper form via Poczta Polska with ZPO on the last day of your visa is NO LONGER valid for new filings in 2026.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'ISAP — Rozporządzenie MSWiA (Dz.U. 2026 poz. 487)',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000487',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'MOS 2.0 — Официальная система подачи',
          en: 'MOS 2.0 — Official Filing System',
        },
        url: 'https://wnioskimos.cudzoziemcy.gov.pl/',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'UDSC — Официальные Q&A по MOS',
          en: 'UDSC — Official MOS Q&A',
        },
        url: 'https://www.gov.pl/web/udsc/mos-qa',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-mos-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'После подачи в MOS 2.0 в Варшаве на почту приходит письмо от iwsc@mazowieckie.pl с номером дела (WSC...) и 120-дневным кодом для привязки дела в InPOL — не пропустите это письмо и проверьте папку «Спам».',
          en: 'After filing via MOS 2.0 in Warsaw, watch for an e-mail from iwsc@mazowieckie.pl containing your case number (WSC...) and a 120-day InPOL linking code — check your spam folder regularly.',
        },
        topicTag: 'mos',
      },
      {
        id: 'cn-mos-2',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Электронное Zaświadczenie о легальном пребывании в MOS 2.0 заменяет старый штамп в паспорте — по отзывам участников, оно появляется после проверки формальных браков либо при вызове на отпечатки.',
          en: 'The electronic Zaświadczenie confirming legal stay in MOS 2.0 replaces the old passport stamp — applicants report it appearing after formal verification or alongside the biometrics appointment.',
        },
        topicTag: 'mos',
      },
    ],
    tags: ['mos', 'changes2025'],
  },
  {
    id: 'art-214-215-refusal-revocation',
    articleCode: 'Art. 214 & Art. 215 Ustawy o cudzoziemcach · Dyrektywa 2003/109/WE',
    title: {
      ru: 'Основания для отказа, сохранение статуса и права детей (Art. 195)',
      en: 'Refusal Grounds, Keeping Resident Status & Children’s Rights (Art. 195)',
    },
    polishOriginalText:
      'Art. 214: Cudzoziemcowi odmawia się udzielenia zezwolenia, jeżeli nie spełnia wymogów z art. 211 lub wymagają tego względy obronności, bezpieczeństwa państwa albo porządku publicznego. Art. 215 ust. 1: Zezwolenie cofa się m.in., jeżeli cudzoziemiec opuścił terytorium UE na okres przekraczający 12 kolejnych miesięcy (24 miesiące w przypadku wcześniejszej Niebieskiej Karty UE), opuścił terytorium RP na okres przekraczający 6 lat lub uzyskał taki status w innym państwie UE.',
    officialSummary: {
      ru: 'Статус долгосрочного резидента ЕС бессрочен (меняется только пластик раз в 5 лет), но аннулируется при непрерывном отсутствии в ЕС более 12 месяцев (24 месяца для бывших держателей Blue Card), отсутствии в Польше более 6 лет либо получении аналогичного статуса в другой стране ЕС.',
      en: 'EU Long-Term Resident status is indefinite (only the plastic card is renewed every 5 years), but it is revoked if you stay outside the EU for more than 12 consecutive months (24 months for former Blue Card holders), outside Poland for more than 6 years, or acquire EU Long-Term Resident status in another EU state.',
    },
    humanExplanation: {
      ru: 'После получения резидента ЕС можно свободно работать без разрешений, а дети, рождённые в период ВНЖ или резидентства, могут претендовать на pobyt stały по Art. 195 ust. 1 pkt 1 lit. b. Главные риски потери статуса — уехать из ЕС дольше чем на 12 месяцев подряд или жить вне Польши более 6 лет.',
      en: 'Once granted EU Resident status, you have unrestricted access to the Polish labor market, and children born during your temporary residence or after you obtain resident status can apply directly for pobyt stały under Art. 195 ust. 1 pkt 1 lit. a–b. The main risks of losing status are leaving the EU for >12 consecutive months or living outside Poland for >6 years.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 214 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-214',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 215 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-215',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Dyrektywa 2003/109/WE',
        url: 'https://sip.lex.pl/akty-prawne/dzienniki-UE/dyrektywa-2003-109-we-dotyczaca-statusu-obywateli-panstw-trzecich-bedacych-67541649',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-215-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Если у родителя уже есть карта резидента ЕС и на момент рождения ребёнка у одного из родителей был ВНЖ (pobyt czasowy), ребёнка можно подавать сразу на pobyt stały по Art. 195 ust. 1 pkt 1 lit. b.',
          en: 'Once a parent holds EU Long-Term Resident status, a child born while a parent held temporary residence (pobyt czasowy) — or born after the parent received EU Resident status — can apply immediately for pobyt stały under Art. 195 ust. 1 pkt 1.',
        },
        topicTag: 'postDecision',
      },
      {
        id: 'cn-215-2',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        summary: {
          ru: 'Директива 2003/109/WE гарантирует резидентам ЕС усиленную защиту от выдворения — но серьёзные правонарушения всё равно могут стать основанием для аннулирования статуса.',
          en: 'Directive 2003/109/EC grants EU Long-Term Residents reinforced protection against expulsion, though serious criminal offenses can still trigger revocation.',
        },
        topicTag: 'refusal',
      },
    ],
    tags: ['refusal', 'postDecision'],
  },
  {
    id: 'fees-and-kpa-37',
    articleCode: 'Ustawa o opłacie skarbowej · Art. 37 KPA (Ponaglenie)',
    title: {
      ru: 'Невозвратность оплаты 640 zł и защита от затягивания дела (Art. 37 KPA)',
      en: 'Non-Refundable 640 PLN Fee & Remedies for Processing Delays (Art. 37 KPA)',
    },
    polishOriginalText:
      'Ustawa o opłacie skarbowej (zmiany 2026): Opłata skarbowa za udzielenie zezwolenia na pobyt rezydenta długoterminowego UE (640 zł) nie podlega zwrotowi w przypadku wydania decyzji odmownej albo umorzenia postępowania. Art. 37 § 1 KPA: Stronie służy prawo do wniesienia ponaglenia, jeżeli nie załatwiono sprawy w terminie (bezczynność) lub postępowanie jest prowadzone dłużej niż jest to niezbędne do załatwienia sprawy (przewlekłość).',
    officialSummary: {
      ru: 'Гербовый сбор 640 zł не возвращается в случае отказа либо прекращения производства (umorzenie). При необоснованном затягивании дела заявитель вправе подать ponaglenie (Art. 37 KPA) в вышестоящий орган через воеводу, а затем жалобу в административный суд (WSA).',
      en: 'The 640 PLN stamp duty is non-refundable upon refusal or discontinuation of proceedings (umorzenie). When a case is unduly delayed, the applicant may file a formal reminder (ponaglenie, Art. 37 KPA) to the higher authority via the voivode, followed by a court complaint to the Voivodeship Administrative Court (WSA).',
    },
    humanExplanation: {
      ru: 'Две критичные правовые нормы для практики: (1) оплачивайте 640 zł только когда уверены, что все 5 условий выполнены — даже если вы сами отзовёте заявление (umorzenie), деньги сгорают; (2) если вас больше 6 месяцев не вызывают на отпечатки или дело зависло без движения, в административном праве существует механизм ponaglenie и жалобы на przewlekłość.',
      en: 'Two crucial practical rules: (1) pay the 640 PLN fee only when you are certain all eligibility criteria are met — even withdrawing your own application (umorzenie) forfeits the fee; (2) if you wait over 6 months without a biometrics invite or your case stalls, administrative law provides ponaglenie and court complaints for excessive delay (przewlekłość).',
    },
    changeNotice: {
      ru: 'С 2026 года официально закреплена невозвратность гербового сбора 640 zł как при отказе, так и при прекращении (отзыве) дела — старые инструкции о возврате 640 zł больше не действуют.',
      en: 'Since 2026, the 640 PLN stamp duty is officially non-refundable on both refusal and case withdrawal (umorzenie) — older guides claiming you can get a refund are obsolete.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'UDSC — Официальное разъяснение о невозвратности 640 zł',
          en: 'UDSC — Official Notice on 640 PLN Non-Refundability',
        },
        url: 'https://www.gov.pl/web/udsc/brak-zwrotu-oplaty-skarbowej-w-przypadku-odmowy-udzielenia-zezwolenia-pobytowego-odmowy-zmiany-zezwolenia-na-pobyt-czasowy-i-prace-odmowy-przedluzenia-wizy-lub-odmowy-wydania-wizy-schengen-na-granicy-i-w-przypadku-umorzenia-postepowania-w-takiej-sprawie',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 37 Kodeksu postępowania administracyjnego (Ponaglenie)',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-postepowania-administracyjnego-16784712/art-37',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-kpa-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'Участники отмечают важную разницу: пока не сданы отпечатки, 60-дневный срок на решение (Art. 222d) ещё не тикает, но ожидание самого вызова на отпечатки более 6 месяцев может рассматриваться как przewlekłość postępowania.',
          en: 'Applicants highlight a key distinction: until fingerprints are collected, the formal decision clock (Art. 222d) has not started, yet waiting over 6 months just for a biometrics appointment can still be challenged as przewlekłość postępowania.',
        },
        topicTag: 'urzad',
      },
    ],
    tags: ['payments', 'changes2025', 'refusal'],
  },
  {
    id: 'covid-stay-extension',
    articleCode: 'Dz.U. 2020 poz. 374 (Ustawa COVID-19)',
    title: {
      ru: 'Правовое основание пребывания на «ковидном» продлении (2020–2023)',
      en: 'Legal Basis for COVID-19 Stay Extensions (2020–2023)',
    },
    polishOriginalText:
      'Ustawa z dnia 2 marca 2020 r. o szczególnych rozwiązaniach związanych z zapobieganiem, przeciwdziałaniem i zwalczaniem COVID-19 (Dz.U. 2020 poz. 374): przewidywała z mocy prawa przedłużenie okresu ważności wiz krajowych oraz zezwoleń na pobyt czasowy w okresie stanu zagrożenia epidemicznego i stanu epidemii aż do 30. dnia po odwołaniu stanu zagrożenia epidemicznego (31 lipca 2023 r.).',
    officialSummary: {
      ru: 'Закон о противодействии COVID-19 автоматически продлевал легальность пребывания по национальным визам и картам побыту в период эпидемии и угрозы эпидемии (до 31 июля 2023 года включительно).',
      en: 'The Polish COVID-19 Act automatically extended the legal validity of national visas and temporary residence permits throughout the epidemic and epidemic-threat states (through July 31, 2023 inclusive).',
    },
    humanExplanation: {
      ru: 'Если в ваш 5-летний период (например, 2021–2026) попадают месяцы, когда ваша виза или карта уже формально истекли, но действовало автоматическое ковидное продление — это полностью легальное пребывание. Указывайте ссылку на Dz.U. 2020 poz. 374 в пояснении к анкете, чтобы у инспектора не возникало вопросов о «разрыве».',
      en: 'If your 5-year stay window (e.g., 2021–2026) includes months when your visa or card had expired on paper but was covered by the automatic COVID extension, that period is 100% legal stay. Cite Dz.U. 2020 poz. 374 in your application notes so caseworkers do not mistake it for a gap.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'ISAP — Ustawa COVID-19 (Dz.U. 2020 poz. 374)',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20200000374',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-covid-1',
        period: { ru: 'II кв. 2026', en: '2026 Q2' },
        summary: {
          ru: 'В чате специально закрепили точное название и номер Dz.U. 2020 poz. 374 — инспекторы иногда просят вписать законное основание «ковидного» промежутка между картами.',
          en: 'Applicants keep the exact statutory citation Dz.U. 2020 poz. 374 handy — inspectors sometimes ask for the formal legal basis covering the COVID gap between residence cards.',
        },
        topicTag: 'stay5y',
      },
    ],
    tags: ['stay5y'],
  },
];
