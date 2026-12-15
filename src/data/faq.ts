import type { FaqItem } from '../types/content';

export const faqItems: FaqItem[] = [
  // =====================================================================
  // 1. COMMON FAQ (24 most frequent 2025–2026 questions)
  // =====================================================================
  {
    id: 'mos-mandatory',
    category: 'mos',
    question: {
      ru: 'Можно ли ещё подать бумажное заявление почтой (Poczta Polska) или лично в окошко?',
      en: 'Can I still submit a paper application by post (Poczta Polska) or in person at the office counter?',
    },
    answer: {
      ru: 'Нет. С середины 2026 года (Dz.U. 2026 poz. 487) заявления на долгосрочного резидента ЕС подаются исключительно электронно через MOS 2.0 (wnioskimos.cudzoziemcy.gov.pl). Лично в уженд вы приходите позже — по вызову на отпечатки пальцев и сверку оригиналов.',
      en: 'No. Since mid-2026 (Dz.U. 2026 poz. 487), EU Long-Term Resident applications must be submitted exclusively electronically via MOS 2.0 (wnioskimos.cudzoziemcy.gov.pl). You visit the voivodeship office in person later — once summoned for fingerprinting and original document verification.',
    },
    changeNotice: {
      ru: 'Инструкции 2024 года о подаче бумажного заявления заказным письмом устарели и больше не применяются.',
      en: '2024 guides on mailing paper applications by registered post are obsolete and no longer apply.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'ISAP — Dz.U. 2026 poz. 487',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000487',
        verifiedAt: '2026-12-14',
      },
      {
        label: { ru: 'MOS 2.0 — Система подачи', en: 'MOS 2.0 — Filing Portal' },
        url: 'https://wnioskimos.cudzoziemcy.gov.pl/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'mos-braki-formalne',
    category: 'mos',
    question: {
      ru: 'В MOS 2.0 появился статус «ZATWIERDZONY Z BRAKAMI FORMALNYMI» — я допустил ошибку?',
      en: 'MOS 2.0 shows "ZATWIERDZONY Z BRAKAMI FORMALNYMI" — did I make a mistake?',
    },
    answer: {
      ru: 'Нет, в большинстве случаев это абсолютно нормальный статус! До личной явки на сдачу отпечатков пальцев и сверку паспорта дело юридически имеет «формальные пробелы» (braki formalne). Дождитесь приглашения на биометрию или официального списка wezwanie — не нужно срочно подавать новое заявление.',
      en: 'No, in most cases this is completely normal! Until you appear in person for fingerprinting and passport verification, the case legally has "formal deficiencies" (braki formalne). Wait for your biometrics summons or an official wezwanie list — do not rush to file a new application.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: { ru: 'UDSC — Официальные Q&A по MOS', en: 'UDSC — Official MOS Q&A' },
        url: 'https://www.gov.pl/web/udsc/mos-qa',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-braki',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Практически все дела MOS 2.0 в Варшаве, Вроцлаве и Лодзи в 2026 году сначала переходят именно в «Zatwierdzony / Przyjęty z brakami formalnymi», после чего следует вызов на отпечатки.',
          en: 'Almost all MOS 2.0 cases in Warsaw, Wrocław, and Łódź in 2026 first transition into "Zatwierdzony / Przyjęty z brakami formalnymi", followed by a biometrics summons.',
        },
      },
    ],
  },
  {
    id: 'mos-submit-early',
    category: 'eligibility',
    question: {
      ru: 'Раз отпечатков по MOS 2.0 ждут 3–5 месяцев, можно ли податься заранее (до 5 лет)?',
      en: 'Since biometrics under MOS 2.0 take 3–5 months, can I apply early (before reaching 5 years)?',
    },
    answer: {
      ru: 'Нет! Закон (Art. 211) прямо требует 5 лет легального непрерывного пребывания и 3 года (или 2 года при переезде с Blue Card из другой страны ЕС) стабильного дохода непосредственно на дату подачи заявления (дату на UPO в MOS 2.0). Подача даже на несколько недель раньше даёт формальное основание для отказа с потерей 640 zł.',
      en: 'No! The statute (Art. 211) explicitly requires 5 years of legal continuous stay and 3 years (or 2 years if transferring on an EU Blue Card from another EU country) of stable income directly on the filing date (the date on your MOS 2.0 UPO). Filing even a few weeks early provides formal grounds for refusal and losing the 640 PLN fee.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'stamp-stay-5y',
    category: 'eligibility',
    question: {
      ru: 'Засчитывается ли ожидание карт («на штампе») и перерывы между картами в 5 лет стажа?',
      en: 'Does waiting for a residence card ("on the stamp") and gaps between cards count toward the 5 years?',
    },
    answer: {
      ru: 'Да. Период законного пребывания в ожидании решения по предыдущему ВНЖ (на основании Art. 108 — «на штампе») засчитывается в 5-летний срок в полном объёме (1:1), если производство завершилось положительной децизией и целью пребывания не была исключённая категория (например, учёба как основание). Если же по прошлому ВНЖ был отказ или отзыв заявления, либо штамп приходился на обучение, этот период может не зачесться.',
      en: 'Yes. Legal stay while awaiting a decision on a previous temporary residence permit (under Art. 108 — "on the stamp") counts in full (1:1) toward the 5-year requirement, provided the proceeding ended with a positive decision and the purpose of stay was not an excluded category (e.g., studies as the legal basis). If the past permit was refused or withdrawn, or the stamp covered studies, that period may not count.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 108 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-108',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-stamp',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'Ожидание первой КЧП по работе или JDG после визы (в том числе PBH или ковидного продления) стабильно засчитывается 1:1 при наличии положительной децизии по этой КЧП.',
          en: 'Waiting for a first work or JDG temporary residence permit after a visa (including PBH or COVID-19 extension) consistently counts 1:1 once a positive decision is issued for that TRC.',
        },
      },
    ],
  },
  {
    id: 'study-50-percent',
    category: 'eligibility',
    question: {
      ru: 'Как считаются годы учёбы в польском вузе (правило 50%) и какие пребывания вообще не идут в стаж (0%)?',
      en: 'How are Polish university study years counted (50% rule), and which stays do not count at all (0%)?',
    },
    answer: {
      ru: 'По Art. 212 ust. 1 pkt 2 пребывание на основании визы или ВНЖ с целью обучения в вузе (бакалавриат, магистратура, докторантура) засчитывается наполовину (50%, то есть 2 года учёбы = 1 год стажа). Вообще НЕ засчитываются (0%, Art. 212 ust. 2): обучение в полицеальной школе / языковых курсах (если целью ВНЖ была наука), сезонная работа, делегирование иностранным работодателем, временная защита (PESEL UKR). Важно: если вы учились в вузе, но при этом имели ВНЖ по работе или воссоединению семьи, срок считается 1:1 (100%).',
      en: 'Under Art. 212 ust. 1 pkt 2, stay on a visa or TRC issued for higher education (Bachelor, Master, PhD) counts at half rate (50%, i.e., 2 years of study = 1 year of qualifying stay). The following do NOT count at all (0%, Art. 212 ust. 2): post-secondary schools (szkoła policealna) / language courses (when the permit purpose was education), seasonal work, secondment by a foreign employer, and temporary protection (PESEL UKR). Note: if you studied at university while holding a work or family reunification TRC, the stay counts 1:1 (100%).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'absences-calculation',
    category: 'eligibility',
    question: {
      ru: 'Как считаются выезды за границу за 5 лет, включая поездки внутри Шенгена и COVID-19?',
      en: 'How are absences abroad counted over 5 years, including Schengen trips and COVID-19 extensions?',
    },
    answer: {
      ru: 'Ни одна поездка за пределы Польши не должна превышать 6 месяцев, а сумма всех выездов за 5 лет — 10 месяцев (~300 дней). Учитываются все выезды за пределы Польши, включая страны Шенгена (даже без штампов в паспорте — при отсутствии точных дат прикладывается Oświadczenie o podróżach). Если в 5-летний период попадает ковидное продление виз/карт (2020–2023), это полностью легальное пребывание по Dz.U. 2020 poz. 374. Исключения (Art. 195 ust. 4) — служебная командировка от польского работодателя или тяжёлая болезнь — требуют документальных доказательств.',
      en: 'No single trip outside Poland may exceed 6 months, and total absences over 5 years must not exceed 10 months (~300 days). All trips outside Poland count, including to Schengen countries (even without passport stamps — attach an Oświadczenie o podróżach if exact dates are missing). If your 5-year window includes COVID-19 visa/card extensions (2020–2023), that stay is fully legal under Dz.U. 2020 poz. 374. Statutory exceptions (Art. 195 ust. 4) — business trips assigned by a Polish employer or serious illness — require documentary proof.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 195 & Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'ISAP — Dz.U. 2020 poz. 374 (COVID-19)',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20200000374',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'housing-title-meldunek',
    category: 'eligibility',
    question: {
      ru: 'Какой договор жилья подходит (аренда, użyczenie, собственная квартира) и обязателен ли meldunek?',
      en: 'Which housing title is accepted (lease, użyczenie, owned apartment) and is meldunek mandatory?',
    },
    answer: {
      ru: 'Подходят действующий договор аренды (umowa najmu или najem okazjonalny), акт права собственности на квартиру (akt notarialny / выписка из księga wieczysta), либо договор безвозмездного пользования (umowa użyczenia — обычно от близких родственников или владельца жилья). Сам meldunek по закону НЕ является обязательным для получения резидента ЕС (если хотите карту без адреса — вообще не прикладывайте meldunek). Главное, чтобы договор жилья был действителен на дату подачи и вовремя обновлялся при продлении.',
      en: 'Accepted titles include a valid lease agreement (umowa najmu or najem okazjonalny), ownership deed (akt notarialny / księga wieczysta extract), or a rent-free lending agreement (umowa użyczenia — typically from close relatives or the property owner). Address registration (meldunek) is NOT legally required for the EU Resident permit (if you want a card without an address printed on it, do not attach meldunek at all). What matters is that your housing contract is valid on the filing date and renewed on time.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MOS — Карточка резидента ЕС (перечень документов)',
          en: 'MOS — EU Long-Term Resident Guide (Document List)',
        },
        url: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-housing',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'Ипотека или собственное жильё сами по себе не ускоряют дело и не заменяют требования закона, но полностью снимают вопросы уженда о продлении договора аренды во время ожидания.',
          en: 'A mortgage or owned apartment does not speed up processing or waive any statutory requirements, but it eliminates follow-up requests to submit renewed leases while waiting.',
        },
      },
    ],
  },
  {
    id: 'income-threshold-1010-823',
    category: 'income',
    question: {
      ru: 'Какой точный минимум дохода нужен в 2025–2026 и вычитается ли аренда квартиры?',
      en: 'What is the exact minimum income required in 2025–2026, and is rent deducted?',
    },
    answer: {
      ru: 'С 1 января 2025 года действуют пороги нетто (после PIT и ZUS): 1 010 zł в месяц для одинокого заявителя и 823 zł в месяц на каждого члена семьи (например, семья из 3 человек = 2 469 zł нетто в месяц). Аренда жилья сверх этого порога НЕ вычитается. Доход должен быть польским и регулярным каждый месяц на протяжении всех 36 месяцев (или 24 при переезде с Blue Card из другой страны ЕС) и до вынесения децизии.',
      en: 'Since January 1, 2025, the net thresholds (after PIT and ZUS) are 1,010 PLN/month for a single applicant and 823 PLN/month per family member (e.g., a family of 3 = 2,469 PLN net/month). Housing rent is NOT deducted on top of this threshold. Income must be Polish-sourced and regular every month throughout all 36 months (or 24 months when transferring on an EU Blue Card from another EU country) and through the decision date.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-inc-gap',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Если внутри 36 месяцев был 1 месяц без дохода (смена работы), дела обычно проходят; 2 месяца — спорно; 3+ месяца без дохода на уровне порога почти наверняка приведут к отказу (лучше дождаться, пока «пустые» месяцы выйдут за 3-летнее окно).',
          en: 'A 1-month income gap within 36 months (job switch) usually passes; 2 months is borderline; 3+ months without qualifying income almost certainly leads to refusal (better to wait until the gap falls outside the 3-year window).',
        },
      },
    ],
  },
  {
    id: 'blue-card-income-2y',
    category: 'income',
    question: {
      ru: 'У меня Niebieska Karta UE (Blue Card) — правда ли, что доход нужен за 2 года вместо 3?',
      en: 'I hold an EU Blue Card (Niebieska Karta UE) — is it true I only need 2 years of income instead of 3?',
    },
    answer: {
      ru: 'Важный правовой нюанс! Согласно буквальному тексту Art. 211 ust. 2 pkt 1 Ustawy o cudzoziemcach, сокращённый 2-летний период подтверждения дохода относится именно к случаям из Art. 212 ust. 1 pkt 1 — то есть к держателям Blue Card, которые переехали в Польшу из другой страны ЕС (набрав часть из 5 лет там, а последние 2 года — в Польше). Если вы прожили все 5 лет в Польше (даже по польской Blue Card), по Art. 211 ust. 2 pkt 2 надёжнее и правильнее подтверждать стабильный доход за полные 3 года.',
      en: 'Important legal nuance! According to the literal wording of Art. 211 ust. 2 pkt 1 of the Act on Foreigners, the shortened 2-year income period applies specifically to Art. 212 ust. 1 pkt 1 cases — i.e., Blue Card holders who moved to Poland from another EU country (accumulating part of the 5 years there and the last 2 years in Poland). If you lived all 5 years in Poland (even on a Polish Blue Card), under Art. 211 ust. 2 pkt 2 it is safer and legally proper to prove stable income for the full 3 years.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-bc',
        period: { ru: 'I кв. 2026', en: '2026 Q1' },
        summary: {
          ru: 'Даже если вы на польской Blue Card, прикладывайте PIT и подтверждение дохода за 3 года — в 2026 году это избавляет от риска wezwanie или спора с инспектором о трактовке Art. 211 ust. 2.',
          en: 'Even if you hold a Polish Blue Card, attach PIT returns and income proof for 3 full years — in 2026 this avoids a wezwanie or a dispute with the inspector over Art. 211 ust. 2.',
        },
      },
    ],
  },
  {
    id: 'jdg-b2b-income',
    category: 'income',
    question: {
      ru: 'Как подтвердить стабильный доход для ИП (JDG — ryczałt, KPiR, шкала) и на B2B?',
      en: 'How do I prove stable income as a sole proprietor (JDG — ryczałt, KPiR, tax scale) / B2B?',
    },
    answer: {
      ru: 'Для JDG прикладывают: годовые декларации PIT за 3 последних года с UPO (PIT-28 для ryczałt, PIT-36 / PIT-36L для шкалы и линейного налога), справку из налоговой об отсутствии долгов (zaświadczenie o niezaleganiu w podatkach), выписку из CEIDG, справки ZUS US-7 / ZUS DRA и о неимении долгов в ZUS. За текущий незавершённый год — реестр приходов/KPiR (ewidencja przychodów / podsumowanie KPiR) по месяцам и банковские выписки. Важно: регулярные ежемесячные фактуры критичны — «нулевые» месяцы с одной только оплатой ZUS могут трактоваться как нестабильный доход.',
      en: 'For JDG, attach: annual PIT returns for the last 3 years with UPO (PIT-28 for ryczałt, PIT-36 / PIT-36L for tax scale / flat tax), a tax office clearance certificate (zaświadczenie o niezaleganiu w podatkach), a CEIDG extract, ZUS US-7 / ZUS DRA, and a ZUS no-arrears certificate. For the current incomplete year, provide monthly revenue ledgers (ewidencja przychodów / KPiR summary) and bank statements. Crucial: regular monthly invoices matter — "zero" months with only ZUS payments may be treated as unstable income.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MOS — Документы о доходе для резидента ЕС',
          en: 'MOS — Income Documents for EU Long-Term Resident',
        },
        url: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-jdg-ryczalt',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'На ryczałt нельзя подать совместный PIT с супругом, но доход супруга-ИП всё равно засчитывается для содержания неработающего супруга при законной общности имущества (wspólność majątkowa) + Oświadczenie o utrzymaniu rodziny.',
          en: 'Under ryczałt you cannot file a joint PIT with a spouse, but the JDG spouse’s income still counts toward supporting a non-working spouse under marital joint property (wspólność majątkowa) + an Oświadczenie o utrzymaniu rodziny.',
        },
      },
    ],
  },
  {
    id: 'spouse-income-and-renta',
    category: 'income',
    question: {
      ru: 'Можно ли подтвердить доход заработком супруга (совместный PIT) или договором ренты?',
      en: 'Can I prove income using my spouse’s earnings (joint PIT) or an annuity agreement (umowa renty)?',
    },
    answer: {
      ru: 'Доход семьи (совместный PIT супругов либо доход супруга при отсутствии брачного контракта о раздельности имущества + Oświadczenie o utrzymaniu rodziny) засчитывается при условии, что суммарный доход нетто покрывает по 823 zł на каждого члена семьи. Однако в 2026 году в отдельных воеводствах (например, в Познани) инспекторы стали строже проверять наличие личного дохода. Договор ренты (umowa renty) обычно используют для совершеннолетних детей; его рекомендуется обязательно зарегистрировать в налоговой через формуляр SD-Z2.',
      en: 'Family income (joint spousal PIT, or a spouse’s income without a prenuptial separation of property + Oświadczenie o utrzymaniu rodziny) is accepted as long as total net income covers 823 PLN per family member. However, in 2026 some voivodeships (e.g., Poznań) have scrutinized personal income more strictly. An annuity agreement (umowa renty) is typically used for adult children and should be registered with the tax office via form SD-Z2.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: { ru: 'gov.pl — Формуляр SD-Z2 (налоговая)', en: 'gov.pl — Tax Form SD-Z2' },
        url: 'https://www.gov.pl/web/gov/zglos-otrzymanie-majatku-ze-spadku-lub-darowizny-formularz-podatkowy-sd-z2',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-spouse',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'malopolskie',
        summary: {
          ru: 'В Кракове в конце 2026 года семьи из 4 человек с супругой на содержании и совместными PIT за 5 лет успешно получали децизии по MOS 2.0 за ~5,5 месяцев без доносов.',
          en: 'In Kraków in late 2026, families of 4 with a dependent spouse and 5 years of joint PIT returns received MOS 2.0 decisions in ~5.5 months without follow-up submissions.',
        },
      },
    ],
  },
  {
    id: 'zus-us7-how',
    category: 'income',
    question: {
      ru: 'Зачем нужна справка ZUS US-7 и как её быстро получить?',
      en: 'Why do I need a ZUS US-7 certificate and how can I get it quickly?',
    },
    answer: {
      ru: 'ZUS US-7 подтверждает периоды вашего страхования и взносов за последние годы в одном официальном электронном документе. Она заказывается бесплатно за 5 минут на портале PUE ZUS: «Ubezpieczony» → «Panel ubezpieczonego» → «Usługi» → «Wniosek US-7» → подписать Profil Zaufany. Прикладывание US-7 сразу в MOS часто избавляет от дополнительного wezwania (при этом справку из налоговой о niezaleganiu w podatkach US-7 не заменяет — её берут отдельно в Urząd Skarbowy / e-Urząd Skarbowy).',
      en: 'ZUS US-7 confirms your social insurance and contribution periods over recent years in a single official electronic document. You can request it for free in 5 minutes on PUE ZUS: "Ubezpieczony" → "Panel ubezpieczonego" → "Usługi" → "Wniosek US-7" → sign with Profil Zaufany. Attaching US-7 upfront in MOS often prevents an extra wezwanie (note: US-7 does not replace the tax office no-arrears certificate, which is obtained separately via e-Urząd Skarbowy).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: { ru: 'MOS — Карточка резидента ЕС', en: 'MOS — EU Long-Term Resident Guide' },
        url: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'b1-proof',
    category: 'language',
    question: {
      ru: 'Какие документы подтверждают знание польского языка на уровне B1 в 2026 году?',
      en: 'Which documents prove B1 Polish language proficiency in 2026?',
    },
    answer: {
      ru: 'Надёжнее всего принимаются государственный сертификат B1/B2/C1 от Państwowa Komisja (certyfikatpolski.pl), диплом окончания польского вуза с польским языком обучения (обучение на английском языке в польском вузе НЕ освобождает от B1!) и свидетельство окончания польской школы (szkoła podstawowa / liceum / technikum). Выпускники польских вузов и лицеев с матурой также могут получить госсертификат без экзамена через систему NAWA (~20 EUR). Сертификаты частных курсов не подходят.',
      en: 'The most reliable proofs are the state B1/B2/C1 certificate from the State Commission (certyfikatpolski.pl), a Polish university diploma taught in Polish (English-taught degrees in Poland do NOT exempt you from B1!), or a graduation certificate from a Polish school (szkoła podstawowa / liceum / technikum). Graduates of Polish universities and liceums with matura can also obtain the state certificate without an exam via NAWA (~20 EUR). Private language school certificates are not accepted.',
    },
    changeNotice: {
      ru: 'После изменений 2025 года свидетельства полицеальных школ перестали быть универсальной заменой госэкзамена — не полагайтесь на советы 2024 года.',
      en: 'Following the 2025 amendments, post-secondary school (szkoła policealna) certificates are no longer a universal substitute for the state exam — do not rely on 2024 advice.',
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
          ru: 'certyfikatpolski.pl — Регистрация на экзамен',
          en: 'certyfikatpolski.pl — Exam Registration',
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
        id: 'cn-faq-b1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Между датой госэкзамена B1 и получением бумажного сертификата в 2026 году обычно проходит 3–4,5 месяца. Если податься до получения оригинала, придётся срочно досылать его на wezwanie — безопаснее дождаться документа на руки. В Варшаве к сертификату иногда просят приложить и вкладыш (suplement).',
          en: 'In 2026, it typically takes 3–4.5 months between taking the B1 state exam and receiving the paper certificate. Filing before you have it in hand risks an urgent wezwanie — it is safer to wait. In Warsaw, inspectors sometimes also request the certificate supplement (suplement).',
        },
      },
    ],
  },
  {
    id: 'children-16-b1-and-school',
    category: 'language',
    question: {
      ru: 'Нужен ли детям сертификат B1 (до 16 лет и старше 16), и подходит ли польская школа?',
      en: 'Do children need a B1 certificate (under 16 vs. 16+), and does a Polish school certificate count?',
    },
    answer: {
      ru: 'Дети, которым на день подачи заявления не исполнилось 16 лет, полностью освобождены от подтверждения знания польского языка (Art. 211 ust. 3b), даже если 16 лет исполнится уже во время ожидания децизии. Подросткам 16+ лет, окончившим в Польше szkoła podstawowa (8 классов), liceum или technikum с польским языком обучения, сдавать госэкзамен B1 не нужно — достаточно приложить świadectwo ukończenia szkoły (Art. 211 ust. 3 pkt 2). Осторожно со стажем детей-школьников: в анкетах и визах целью их пребывания должно быть проживание с родителями (pobyt z rodzicem), а не nauka.',
      en: 'Children under 16 on the application filing date are fully exempt from proving Polish proficiency (Art. 211 ust. 3b), even if they turn 16 while awaiting the decision. Teenagers aged 16+ who completed a Polish-language szkoła podstawowa (8 grades), liceum, or technikum do not need the B1 state exam — their graduation certificate (świadectwo ukończenia szkoły) suffices (Art. 211 ust. 3 pkt 2). Watch out for children’s stay basis: their visas/TRCs should list living with a parent (pobyt z rodzicem), not education (nauka).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-child-school',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        summary: {
          ru: 'В 2026 году подростки 16 лет, окончившие 8-й класс польской szkoły podstawowej и продолжающие учёбу в лицее, успешно подавались со свидетельством об окончании podstawówki без сдачи госэкзамена B1.',
          en: 'In 2026, 16-year-olds who completed 8th grade of a Polish szkoła podstawowa and continued into liceum successfully filed using their podstawówka graduation certificate without taking the B1 exam.',
        },
      },
    ],
  },
  {
    id: 'fee-refund',
    category: 'mos',
    question: {
      ru: 'Возвращают ли 640 zł в случае отказа или отзыва заявления до присвоения номера дела?',
      en: 'Is the 640 PLN fee refunded if the application is refused or withdrawn before a case number is assigned?',
    },
    answer: {
      ru: 'Нет. В 2026 году действует официальное правило: гербовый сбор 640 zł за разрешение на пребывание резидента ЕС не подлежит возврату ни при отказе (odmowa), ни при прекращении производства по вашей инициативе (umorzenie). Проверяйте все условия до оплаты и отправки анкеты.',
      en: 'No. Under the 2026 rule, the 640 PLN stamp duty for an EU Long-Term Resident permit is non-refundable both upon refusal (odmowa) and upon discontinuation at your own request (umorzenie). Verify all eligibility requirements before paying and submitting.',
    },
    changeNotice: {
      ru: 'Старые инструкции 2024 года о возврате 640 zł после отзыва заявления больше не актуальны.',
      en: 'Old 2024 guides about getting the 640 PLN refunded after withdrawing an application are no longer valid.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'UDSC — Разъяснение о невозвратности 640 zł',
          en: 'UDSC — Clarification on Non-Refundability of the 640 PLN Fee',
        },
        url: 'https://www.gov.pl/web/udsc/brak-zwrotu-oplaty-skarbowej-w-przypadku-odmowy-udzielenia-zezwolenia-pobytowego-odmowy-zmiany-zezwolenia-na-pobyt-czasowy-i-prace-odmowy-przedluzenia-wizy-lub-odmowy-wydania-wizy-schengen-na-granicy-i-w-przypadku-umorzenia-postepowania-w-takiej-sprawie',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'sign-attachments-mos',
    category: 'mos',
    question: {
      ru: 'Нужно ли подписывать каждый скан в MOS 2.0 через Profil Zaufany?',
      en: 'Do I need to sign every PDF scan in MOS 2.0 with Profil Zaufany?',
    },
    answer: {
      ru: 'Нет: сканы бумажных документов с живыми подписями (умова, сертификат B1, договор аренды) загружаются обычным PDF/JPG, а оригиналы сверяются на отпечатках. Электронная подпись (Profil Zaufany / podpis kwalifikowany) обязательна для самой анкеты MOS 2.0, ваших собственных электронных oświadczeń и писем через e-Doręczenia.',
      en: 'No: scans of paper documents bearing handwritten signatures (employment contract, B1 certificate, lease) are uploaded as regular PDF/JPG files, and originals are verified at biometrics. An electronic signature (Profil Zaufany / qualified e-signature) is mandatory for the MOS 2.0 application itself, your own electronic declarations (oświadczenia), and letters sent via e-Doręczenia.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'ISAP — Dz.U. 2026 poz. 487',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000487',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'edoreczenia-and-epuap',
    category: 'mos',
    question: {
      ru: 'Нужно ли заводить ящик e-Doręczenia в 2026 году и чем он опаснее ePUAP?',
      en: 'Should I set up an e-Doręczenia mailbox in 2026, and why is it stricter than ePUAP?',
    },
    answer: {
      ru: 'Да, завести бесплатный ящик e-Doręczenia (через gov.pl / mObywatel) настоятельно рекомендуется: в 2026 году это основной официальный электронный канал для отправки ponaglenie, запросов статуса и доносов, а часть ужендов присылает туда wezwania и электронные децизии. Важнейшее отличие от ePUAP: в e-Doręczenia строго действует фикция доставки (fikcja doręczenia) — если вы не откроете пришедшее письмо в течение 14 дней, оно юридически считается вручённым, и начинают тикать сроки на wezwanie или апелляцию! Включите email/SMS-уведомления и проверяйте ящик регулярно.',
      en: 'Yes, setting up a free e-Doręczenia mailbox (via gov.pl / mObywatel) is strongly recommended: in 2026 it is the primary official electronic channel for ponaglenie, status inquiries, and supplementary filings, and many offices send wezwania and electronic decisions there. Crucial difference from ePUAP: e-Doręczenia strictly enforces deemed service (fikcja doręczenia) — if you do not open an incoming letter within 14 days, it is legally deemed delivered and your wezwanie or appeal deadlines start running! Enable email/SMS alerts and check it regularly.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'gov.pl — Официальный портал e-Doręczenia',
          en: 'gov.pl — Official e-Doręczenia Portal',
        },
        url: 'https://www.gov.pl/web/e-doreczenia',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-edor',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'Если у вас не было ящика e-Doręczenia и уженд отправил электронно подписанную децизию обычной почтой (распечатку без «мокрой» печати), заведите e-Doręczenia и запросите электронный оригинал (xml/pdf с подписью) либо сверяйте таблицу цифровой подписи на последней странице.',
          en: 'If you did not have e-Doręczenia and the office mailed a printout of a digitally signed decision (without a wet stamp), activate e-Doręczenia and request the signed electronic original (xml/pdf) or check the digital signature summary on the last page.',
        },
      },
    ],
  },
  {
    id: 'change-job-while-waiting',
    category: 'urzad',
    question: {
      ru: 'Можно ли сменить работу или адрес во время ожидания децизии по резиденту ЕС?',
      en: 'Can I change my job or residential address while waiting for the EU Resident decision?',
    },
    answer: {
      ru: 'Да, если ваш текущий статус/карта позволяет смену работодателя. Главное — не допускать длительного перерыва в стабильном доходе и медстраховке и обязательно донести новый договор (либо новый договор аренды и уведомление о смене адреса для корреспонденции по Art. 41 KPA) в дело с сопроводительным письмом и сигнатурой.',
      en: 'Yes, provided your current residence status/card allows changing employers. The key is to avoid a prolonged gap in stable income or health insurance, and to promptly submit your new contract (or new lease plus a correspondence address change notice under Art. 41 KPA) to your case file with a cover letter and case signature.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MUW — Как досылать документы с pismo przewodnie',
          en: 'MUW — Submitting Documents with a Cover Letter (Pismo przewodnie)',
        },
        url: 'https://migrant.wsc.mazowieckie.pl/pl/komunikaty/korzystaj-z-pisma-przewodniego-wysylajac-dokumenty-do-wydzialu-spraw-cudzoziemcow',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'usc-transcription-apostille',
    category: 'urzad',
    question: {
      ru: 'Нужна ли транскрипция (umiejscowienie) свидетельств о браке/рождении в USC и присяжный перевод?',
      en: 'Do I need Polish USC transcription (umiejscowienie) of marriage/birth certificates and a sworn translation?',
    },
    answer: {
      ru: 'Все иностранные документы (свидетельства о браке, рождении детей, справки о смене фамилии) для уженда должны сопровождаться присяжным переводом на польский язык (tłumacz przysięgły). Польская транскрипция в USC (umiejscowienie) обычно НЕ обязательна для самого резидента ЕС, но сильно упрощает дальнейшую подачу на польское гражданство, смену фамилий и оформление дел детей. Если вы делали транскрипцию, иностранный оригинал свидетельства можно вернуть отдельным заявлением в USC (шаблон есть в разделе «Словарь и шаблоны»).',
      en: 'All foreign civil documents (marriage certificates, children’s birth certificates, name change records) submitted to the office must be accompanied by a Polish sworn translation (tłumacz przysięgły). Polish USC transcription (umiejscowienie) is generally NOT mandatory for the EU Resident permit itself, but it greatly simplifies future Polish citizenship applications, name updates, and children’s cases. If you do transcribe a certificate, you can request the return of the foreign original from USC via a separate letter (template available in Glossary & Templates).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'gov.pl — Транскрипция (umiejscowienie) иностранных актов в USC',
          en: 'gov.pl — USC Transcription of Foreign Civil Records',
        },
        url: 'https://www.gov.pl/web/gov/wpisz-zagraniczny-akt-urodzenia-do-polskiego-rejestru-stanu-cywilnego-transkrypcja',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'ponaglenie-before-bio',
    category: 'urzad',
    question: {
      ru: 'Прошло 6 месяцев после подачи в MOS 2.0, а на отпечатки всё не вызывают — можно подать ponaglenie?',
      en: 'It has been 6 months since filing in MOS 2.0 with no biometrics summons — can I file a ponaglenie?',
    },
    answer: {
      ru: 'Законный срок вынесения децизии (Art. 222d) формально начинает течь после сдачи отпечатков, однако само необоснованное ожидание вызова на биометрию более 6 месяцев на практике рассматривается как затягивание процедуры (przewlekłość postępowania). В такой ситуации заявители подают zapytanie o stan sprawy / prośba o przyspieszenie, а далее — ponaglenie по Art. 37 KPA (через воеводу в Szef UDSC; шаблон есть в разделе шаблонов).',
      en: 'The statutory decision deadline (Art. 222d) formally starts running after biometrics, yet an unjustified wait of over 6 months just for a biometrics summons is treated in practice as excessive delay (przewlekłość postępowania). In this situation, applicants send a status/expedite inquiry (zapytanie o stan sprawy / prośba o przyspieszenie) followed by a formal ponaglenie under Art. 37 KPA (via the Voivode to the Head of UDSC; template available in Templates).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 37 KPA',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-postepowania-administracyjnego-16784712/art-37',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'address-on-card',
    category: 'urzad',
    question: {
      ru: 'Как получить пластиковую карту резидента БЕЗ указания адреса?',
      en: 'How can I get the plastic EU Resident card WITHOUT my address printed on it?',
    },
    answer: {
      ru: 'Не прикладывайте справку о прописке (meldunek) к заявлению в MOS, либо подайте заявление с просьбой не печатать адрес на карте (шаблон есть в разделе «Словарь и шаблоны»). Учтите, что практика отличается по воеводствам: если в деле уже есть действующий электронный meldunek, часть ужендов всё равно впечатывает адрес.',
      en: 'Do not attach a meldunek (address registration) certificate to your MOS filing, or submit a request asking not to print the address on the card (template available in Glossary & Templates). Keep in mind that practice varies by voivodeship: if an active electronic meldunek is already on file, some offices still print the address.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'UDSC — Информация о картах побыту',
          en: 'UDSC — Residence Card Information',
        },
        url: 'https://www.gov.pl/web/udsc',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'children-after-resident',
    category: 'postDecision',
    question: {
      ru: 'Что делать с детьми, рождёнными после получения родителями карты резидента ЕС?',
      en: 'What about children born after a parent obtains the EU Long-Term Resident permit?',
    },
    answer: {
      ru: 'Ребёнок, родившийся после получения хотя бы одним из родителей статуса долгосрочного резидента ЕС (или pobyt stały), имеет право сразу подаваться на pobyt stały по Art. 195 ust. 1 pkt 1 lit. a Ustawy o cudzoziemcach — без требования 5 лет стажа и B1. То же право (по lit. b) действует и для ребёнка, родившегося в период действия у родителя ВНЖ (pobyt czasowy), если позже родитель получил статус долгосрочного резидента ЕС.',
      en: 'A child born after at least one parent obtained EU Long-Term Resident status (or pobyt stały) is immediately eligible for permanent residence (pobyt stały) under Art. 195 ust. 1 pkt 1 lit. a of the Act on Foreigners — with no 5-year stay or B1 requirement. The same right (under lit. b) applies to a child born while the parent held a temporary residence permit (pobyt czasowy) if the parent later obtained EU Long-Term Resident status.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 195 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-195',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'PUW Białystok — Карточка услуги для ребёнка резидента',
          en: 'PUW Białystok — Service Card for a Resident’s Child',
        },
        url: 'https://www.gov.pl/web/uw-podlaski/maloletnie-dziecko-cudzoziemca-na-pobycie-stalym-lub-rezydenta',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'card-renewal-vs-status',
    category: 'postDecision',
    question: {
      ru: 'Карта выдаётся на 5 лет — нужно ли через 5 лет снова доказывать доход и B1?',
      en: 'The plastic card is valid for 5 years — do I have to prove income and B1 again in 5 years?',
    },
    answer: {
      ru: 'Нет! Сам статус долгосрочного резидента ЕС бессрочный. Каждые 5 лет происходит только техническая замена пластиковой карты (wymiana karty pobytu) — заново доказывать 5 лет пребывания, доход и B1 не нужно. Главное — не нарушать лимиты отсутствия (12 мес. вне ЕС / 6 лет вне Польши).',
      en: 'No! The EU Long-Term Resident status itself is indefinite. Every 5 years you only perform a technical replacement of the plastic card (wymiana karty pobytu) — you do not need to re-prove 5 years of stay, income, or B1. Just respect the absence limits (12 months outside the EU / 6 years outside Poland).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 215 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-215',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'citizenship-after-resident',
    category: 'postDecision',
    question: {
      ru: 'Через сколько лет после карты резидента ЕС можно подать на польское гражданство?',
      en: 'How many years after getting the EU Resident permit can I apply for Polish citizenship?',
    },
    answer: {
      ru: 'По стандартной процедуре признания гражданином через воеводу (uznanie za obywatela polskiego, Art. 30 Ustawy o obywatelstwie polskim) требуется 3 года непрерывного пребывания в Польше с даты децизии о статусе долгосрочного резидента ЕС (или 2 года, если вы состоите в браке с гражданином Польши не менее 3 лет). За эти 3 года снова проверяются лимиты выездов (до 10 мес. суммарно и до 6 мес. за раз), стабильный доход, право на жильё и B1 (ваш госсертификат B1 бессрочный и подходит повторно). Подать прошение Президенту РП можно в любой момент без ожидания 3 лет, но решение полностью дискреционное.',
      en: 'Under the standard administrative recognition procedure via the Voivode (uznanie za obywatela polskiego, Art. 30 of the Polish Citizenship Act), you need 3 years of continuous residence in Poland from the date of your EU Long-Term Resident decision (or 2 years if married to a Polish citizen for at least 3 years). During those 3 years, absence limits (max 10 months total / 6 months per trip), stable income, housing title, and B1 are checked again (your state B1 certificate never expires and can be reused). You may petition the President of Poland at any time without waiting 3 years, though that decision is purely discretionary.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 30 Ustawy o obywatelstwie polskim',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/obywatelstwo-polskie-17803819/art-30',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-faq-citizenship',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'Отсчёт 3 лет на гражданство идёт именно от даты получения децизии резидента (а не от даты подачи на неё), и лимит 300 дней отсутствия начинает считаться заново за эти 3 года.',
          en: 'The 3-year citizenship clock runs from the date you receive the EU Resident decision (not the filing date), and the 300-day absence allowance resets for those 3 years.',
        },
      },
    ],
  },

  // =====================================================================
  // 2. CORNER CASES (10 rare but answered high-value 2025–2026 edge cases)
  // =====================================================================
  {
    id: 'cc-pesel-ukr-cukr',
    category: 'eligibility',
    isCornerCase: true,
    question: {
      ru: 'Засчитывается ли статус PESEL UKR (ochrona czasowa) в 5 лет на резидента ЕС?',
      en: 'Does PESEL UKR (temporary protection / ochrona czasowa) count toward the 5 years for EU Resident?',
    },
    answer: {
      ru: 'Нет. Согласно Art. 213 ust. 1 pkt 1 lit. e Ustawy o cudzoziemcach и нормам о временной защите, пребывание по статусу UKR (ochrona czasowa) исключает прямую подачу на долгосрочного резидента ЕС и не засчитывается в обязательный 5-летний стаж. Чтобы в будущем получить статус резидента ЕС, нужно сначала перейти на обычное разрешение на временное пребывание (pobyt czasowy — например, по работе, бизнесу или воссоединению семьи) и набрать 5 лет на квалифицируемых основаниях.',
      en: 'No. Under Art. 213 ust. 1 pkt 1 lit. e of the Act on Foreigners and temporary protection rules, stay under UKR status (ochrona czasowa) bars direct application for the EU Long-Term Resident permit and does not count toward the mandatory 5-year stay. To qualify in the future, you must first switch to a standard temporary residence permit (pobyt czasowy — e.g., work, business, or family reunification) and accumulate 5 years on qualifying grounds.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 213 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-213',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-ukr',
        period: { ru: 'I кв. 2026', en: '2026 Q1' },
        summary: {
          ru: 'В 2026 году воеводские уженды (в частности Опольское и Лодзинское) прямо подтвердили в официальных Q&A, что годы под временной защитой PESEL UKR не суммируются в 5-летний срок для резидента ЕС.',
          en: 'In 2026, voivodeship offices (notably Opole and Łódź) explicitly confirmed in official Q&As that years under PESEL UKR temporary protection do not count toward the 5-year EU Resident threshold.',
        },
      },
    ],
  },
  {
    id: 'cc-blue-card-other-eu',
    category: 'eligibility',
    isCornerCase: true,
    question: {
      ru: 'Переезд в Польшу по Blue Card из другой страны ЕС: как суммируются 5 лет и от чего считаются 2 года в Польше?',
      en: 'Moving to Poland on an EU Blue Card from another EU country: how are the 5 years combined and when do the 2 years in Poland start?',
    },
    answer: {
      ru: 'По Art. 212 ust. 1 pkt 1 можно сложить законное пребывание по Blue Card в другой стране ЕС и в Польше до 5 лет, но непосредственно перед подачей нужно прожить минимум 2 года в Польше на основании польской Blue Card. Важный практический нюанс: эти 2 года в Польше уженды отсчитывают от даты децизии (начала действия) польской Blue Card, а не от даты подачи заявления на неё. Именно для этой категории (Art. 211 ust. 2 pkt 1) период проверки дохода в Польше сокращён с 3 до 2 лет.',
      en: 'Under Art. 212 ust. 1 pkt 1, you can combine legal Blue Card stay in another EU Member State with Poland to reach 5 years, provided you lived in Poland on a Polish Blue Card for at least the last 2 years immediately before filing. Key practical nuance: offices count those 2 years in Poland from the Polish Blue Card decision/validity start date, not from the date you applied for it. Specifically for this category (Art. 211 ust. 2 pkt 1), the Polish income check is reduced from 3 to 2 years.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-bc-eu',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'Заявители с Blue Card из Германии, Чехии и Литвы успешно зачитывают стаж в Польше — заранее сохраняйте копии предыдущих карт, децизий и подтверждений выездов из первой страны ЕС.',
          en: 'Applicants transferring with Blue Cards from Germany, Czechia, and Lithuania successfully credit their prior stay in Poland — keep copies of previous cards, decisions, and travel records from the first EU country.',
        },
      },
    ],
  },
  {
    id: 'cc-pbh-visa-5y',
    category: 'eligibility',
    isCornerCase: true,
    question: {
      ru: 'Засчитывается ли виза Poland.Business Harbour (PBH, D23) в 5-летний срок?',
      en: 'Does the Poland.Business Harbour (PBH, D23) visa count toward the 5-year stay?',
    },
    answer: {
      ru: 'Да. Национальная виза D23 (Poland.Business Harbour) является полноценной национальной визой и засчитывается в 5-летний стаж 1:1 (100%) с первого дня въезда по ней, равно как и последующее легальное ожидание первой КЧП по ИП/работе на штампе (при условии положительной децизии по этой КЧП).',
      en: 'Yes. The D23 national visa (Poland.Business Harbour) is a full national visa and counts 1:1 (100%) toward the 5-year stay from the first day of entry, along with the subsequent legal wait on the stamp for your first work/JDG temporary residence card (provided that TRC ended with a positive decision).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 212 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-212',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-pbh',
        period: { ru: '2025–2026', en: '2025–2026' },
        summary: {
          ru: 'В 2025–2026 гг. массовая волна специалистов, въехавших по визам PBH в 2020–2021 гг., успешно получает децизии резидента ЕС с полным зачётом визового периода и штампа.',
          en: 'In 2025–2026, a large wave of specialists who entered on PBH visas in 2020–2021 have been receiving EU Resident decisions with full credit for both the visa and the stamp period.',
        },
      },
    ],
  },
  {
    id: 'cc-maternity-urlop',
    category: 'income',
    isCornerCase: true,
    question: {
      ru: 'Декрет (urlop macierzyński / rodzicielski / wychowawczy): идёт ли стаж и как показать доход?',
      en: 'Maternity/parental leave (urlop macierzyński / rodzicielski / wychowawczy): does stay count and how to prove income?',
    },
    answer: {
      ru: 'Весь период декрета полностью засчитывается в 5-летний срок пребывания. Оплачиваемый urlop macierzyński / rodzicielski (выплаты zasiłek macierzyński из ZUS) засчитывается как регулярный доход. Если после этого вы уходите в неоплачиваемый urlop wychowawczy, доход нужно закрыть заработком супруга (совместный PIT или Oświadczenie o utrzymaniu rodziny + PIT/договоры супруга) и обязательно проверить отсутствие разрыва в медстраховке (при необходимости приписаться к ZUS супруга через ZCNA).',
      en: 'The entire parental leave period counts in full toward the 5-year stay. Paid urlop macierzyński / rodzicielski (ZUS zasiłek macierzyński benefits) counts as regular income. If you subsequently take unpaid childcare leave (urlop wychowawczy), cover the income requirement with your spouse’s earnings (joint PIT or Oświadczenie o utrzymaniu rodziny + spouse’s PIT/contracts) and make sure there is no health insurance gap (register under your spouse’s ZUS via ZCNA if needed).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-maternity',
        period: { ru: 'IV кв. 2025', en: '2025 Q4' },
        summary: {
          ru: 'Если супруга часть последних 3 лет была на содержании, затем работала и ушла в декрет, лучше сразу приложить оба пакета документов (и её договоры/ZUS, и Oświadczenie супруга с его PIT), чтобы не получать лишнее wezwanie из-за видимой смены источника страховки.',
          en: 'If a spouse was dependent for part of the last 3 years, then worked and went on maternity leave, attach both document sets upfront (her contracts/ZUS plus the husband’s Oświadczenie and PIT) to avoid an extra wezwanie over the insurance switch.',
        },
      },
    ],
  },
  {
    id: 'cc-incubator-uod-zus',
    category: 'income',
    isCornerCase: true,
    question: {
      ru: 'Работа через бизнес-инкубатор по Umowa o dzieło (без ZUS): чем заменить US-7 и как показать страховку?',
      en: 'Working via a business incubator on Umowa o dzieło (no ZUS): what replaces US-7 and how to prove health insurance?',
    },
    answer: {
      ru: 'По umowa o dzieło взносы ZUS не начисляются, поэтому собственной справки ZUS US-7 у заявителя нет. Стабильный доход подтверждают договорами, справкой о доходах от инкубатора, PIT-37 с UPO и ежемесячными банковскими выписками за 3 года. Обязательную медстраховку подтверждают одним из способов: припиской к NFZ супруга (ZUS ZCNA + US-7 супруга), договором добровольного NFZ (dobrowolne ubezpieczenie NFZ) либо коммерческим полисом, прямо покрывающим лечение и госпитализацию на территории Польши.',
      en: 'Umowa o dzieło does not carry ZUS contributions, so you will not have your own ZUS US-7. Prove stable income using contracts, an income certificate from the incubator, PIT-37 returns with UPO, and monthly bank statements for 3 years. Prove mandatory health insurance via one of: registration under a spouse’s NFZ (ZUS ZCNA + spouse’s US-7), a voluntary NFZ contract (dobrowolne ubezpieczenie NFZ), or a private policy explicitly covering medical treatment and hospitalization in Poland.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-incubator',
        period: { ru: 'IV кв. 2025', en: '2025 Q4' },
        summary: {
          ru: 'Проверяйте заранее, не прерывались ли добровольные платежи NFZ или приписка к супругу в текущем году — инспекторы всегда проверяют актуальную страховку на дату подачи и децизии.',
          en: 'Check ahead of time that voluntary NFZ payments or spousal coverage did not lapse during the current year — inspectors always verify active insurance on both the filing and decision dates.',
        },
      },
    ],
  },
  {
    id: 'cc-savings-foreign-income',
    category: 'income',
    isCornerCase: true,
    question: {
      ru: 'Подходят ли банковские накопления, акции/крипта или доход от иностранного работодателя (PIT-ZG)?',
      en: 'Do bank savings, stocks/crypto, or foreign employer income (PIT-ZG) qualify?',
    },
    answer: {
      ru: 'Банковские накопления (остаток на счёте) сами по себе НЕ заменяют требование «стабильного и регулярного источника дохода» по Art. 211 — при отсутствии регулярных поступлений уженд выносит отказ. Разовые продажи акций, криптовалюты или нерегулярные дивиденды также не считаются стабильным ежемесячным доходом. Зарубежный доход в PIT-36 / PIT-ZG принимается с высоким риском и только если он легализован в Польше с регулярными ежемесячными поступлениями и уплатой налогов — на практике гораздо надёжнее польский источник дохода (UoP / JDG / Zlecenie).',
      en: 'Bank savings (account balance) alone do NOT satisfy the Art. 211 requirement for a "stable and regular source of income" — without regular inflows, the office will refuse. One-off sales of stocks/crypto or irregular dividends also do not qualify as stable monthly income. Foreign income declared on PIT-36 / PIT-ZG carries high risk and is only considered if legalized in Poland with regular monthly inflows and Polish tax payments — in practice, a Polish income source (UoP / JDG / Zlecenie) is far safer.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-savings',
        period: { ru: '2026', en: '2026' },
        summary: {
          ru: 'Усреднение дохода за год не спасает при длительных «пустых» периодах: если 3+ месяцев подряд не было поступлений (только трата сбережений), риск отказа критически высок.',
          en: 'Averaging annual income does not save long empty stretches: if there were 3+ consecutive months without inflows (living only off savings), the risk of refusal is critically high.',
        },
      },
    ],
  },
  {
    id: 'cc-under-26-pit0',
    category: 'income',
    isCornerCase: true,
    question: {
      ru: 'Льгота до 26 лет (Ulga dla młodych / «нулевой PIT»): почему одного PIT-37 недостаточно?',
      en: 'Under-26 tax relief (Ulga dla młodych / "zero PIT"): why is PIT-37 alone not enough?',
    },
    answer: {
      ru: 'Из-за налоговой льготы ulga dla młodych (освобождение от PIT до 85 528 zł в год) в основной строке облагаемого дохода в PIT-37 может стоять 0 zł. Чтобы инспектор не принял декларацию за отсутствие заработка, заявителям до 26 лет обязательно нужно прикладывать за эти годы все формы PIT-11 от работодателей (где явно отражён освобождённый доход), а также ZUS US-7 и договоры.',
      en: 'Because of the ulga dla młodych tax exemption (PIT-exempt up to 85,528 PLN/year), the main taxable income line on PIT-37 may show 0 PLN. To prevent the inspector from mistaking this for zero earnings, applicants under 26 must attach all employer PIT-11 forms for those years (which explicitly show exempt income), along with ZUS US-7 and contracts.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'podatki.gov.pl — Ulga dla młodych (PIT-0)',
        url: 'https://www.podatki.gov.pl/pit/ulgi-odliczenia-i-zwolnienia/ulga-dla-mlodych/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-pit0',
        period: { ru: 'I кв. 2026', en: '2026 Q1' },
        summary: {
          ru: 'Для заявителей старше 26 лет с обычным PIT-37 форма PIT-11 обычно не требуется (в Гданьске её даже не берут), а вот для тех, кто пользовался PIT-0 до 26 лет, PIT-11 критически важен.',
          en: 'For applicants over 26 with standard PIT-37 returns, PIT-11 is usually unnecessary (Gdańsk does not even take it), whereas for those who used PIT-0 under 26, PIT-11 is essential.',
        },
      },
    ],
  },
  {
    id: 'cc-parallel-trc-filing',
    category: 'urzad',
    isCornerCase: true,
    question: {
      ru: 'Можно ли податься параллельно на обычную КЧП и на резидента ЕС для подстраховки?',
      en: 'Can I file in parallel for a regular TRC and an EU Long-Term Resident permit as a backup?',
    },
    answer: {
      ru: 'Да, польский закон не запрещает вести два параллельных производства (например, подать на продление КЧП по работе/семье и одновременно на резидента ЕС). Заявители регулярно используют это как страховку при риске долгого ожидания или спорного нюанса по стажу. Если КЧП выйдет первой, закрывать дело по резиденту НЕ нужно — вы просто продолжаете ждать децизию резидента, имея действующую пластиковую карту. Для уведомления уженда о параллельной подаче есть готовый шаблон в разделе «Словарь и шаблоны».',
      en: 'Yes, Polish law does not prohibit running two parallel proceedings (e.g., renewing a work/family TRC while also applying for the EU Resident permit). Applicants routinely use this as a safety net against long waits or borderline stay-history nuances. If the TRC is approved first, you do NOT need to withdraw the EU Resident case — simply continue waiting for the resident decision while holding a valid plastic card. A template to notify the office of a parallel filing is available in Glossary & Templates.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-cc-parallel',
        period: { ru: 'I кв. 2026', en: '2026 Q1' },
        summary: {
          ru: 'Помните: гербовый сбор (440/340 zł за КЧП и 640 zł за резидента) оплачивается по каждому делу отдельно и с 2026 года не возвращается даже при отзыве одного из заявлений.',
          en: 'Remember: stamp duty (440/340 PLN for TRC and 640 PLN for EU Resident) is paid separately for each case and as of 2026 is non-refundable even if you withdraw one application.',
        },
      },
    ],
  },
  {
    id: 'cc-change-voivodeship-travel',
    category: 'urzad',
    isCornerCase: true,
    question: {
      ru: 'Переезд в другое воеводство или выезд за границу во время ожидания решения — какие риски?',
      en: 'Moving to another voivodeship or traveling abroad while awaiting the decision — what are the risks?',
    },
    answer: {
      ru: 'Переезд в другое воеводство: при смене места проживания дело передаётся в новый воеводский уженд (przekazanie akt), но сроки пересылки законом не ограничены и на практике могут добавить 4–12 месяцев ожидания. Выезд за границу: если у вас есть действующая пластиковая карта побыту или виза, выезжать можно свободно (главное — следить за e-Doręczenia и не пропустить вызов на отпечатки или 7-дневный срок wezwanie). Если же карта истекла и вы остаётесь в Польше только на основании подачи/штампа, выехать в страну гражданства можно, но вернуться в Польшу без новой визы или безвиза уже не получится.',
      en: 'Moving to another voivodeship: changing your place of residence triggers a file transfer (przekazanie akt) to the new voivodeship office, which has no statutory deadline and typically adds 4–12 months of delay. Traveling abroad: if you hold a valid plastic residence card or visa, you may travel freely (just monitor e-Doręczenia so you do not miss a biometrics summons or a 7-day wezwanie). If your card has expired and you are staying in Poland solely on the pending application/stamp, you may exit to your home country, but you cannot re-enter Poland without a new visa or visa-free eligibility.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'SIP LEX — Art. 41 KPA (уведомление о смене адреса)',
          en: 'SIP LEX — Art. 41 KPA (Address Change Notification)',
        },
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-postepowania-administracyjnego-16784712/art-41',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'cc-keep-status-move-eu',
    category: 'postDecision',
    isCornerCase: true,
    question: {
      ru: 'Как не потерять статус резидента ЕС при переезде в другую страну ЕС (правило 12 месяцев и 6 лет)?',
      en: 'How do I keep EU Long-Term Resident status when moving to another EU country (12-month & 6-year rules)?',
    },
    answer: {
      ru: 'По Art. 215 Ustawy o cudzoziemcach статус долгосрочного резидента ЕС аннулируется (cofnięcie), если вы: 1) непрерывно отсутствуете за пределами территории ЕС более 12 месяцев (для бывших держателей Blue Card — более 24 месяцев); 2) непрерывно отсутствуете в Польше более 6 лет (даже проживая в другой стране ЕС); 3) получили статус долгосрочного резидента ЕС в другом государстве ЕС. Также помните: сама польская карта резидента ЕС даёт в других странах Шенгена туристические 90/180 дней — для жизни и работы, например, в Германии нужно оформить местный ВНЖ по упрощённой процедуре для резидентов ЕС.',
      en: 'Under Art. 215 of the Act on Foreigners, EU Long-Term Resident status is revoked (cofnięcie) if you: (1) remain continuously outside EU territory for more than 12 months (or 24 months for former Blue Card holders); (2) remain continuously outside Poland for more than 6 years (even while living in another EU country); or (3) acquire EU Long-Term Resident status in another EU Member State. Also note: the Polish EU Resident card itself only grants 90/180 tourist days in other Schengen countries — to live and work in, say, Germany, you must apply for a local residence permit under the simplified EU resident procedure.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 215 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-215',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'InfoOpt Małopolska — Когда аннулируется статус резидента ЕС',
          en: 'InfoOpt Małopolska — When EU Resident Status Is Revoked',
        },
        url: 'https://infoopt.pl/kiedy-cofa-sie-zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
];
