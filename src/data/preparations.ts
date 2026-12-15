import type {
  ChecklistItem,
  PaymentGuideItem,
  PrepTopic,
  VoivodeshipPaymentLink,
} from '../types/content';

export const prepTopics: PrepTopic[] = [
  {
    id: 'prep-stay',
    title: {
      ru: '1. Пять лет легального и непрерывного пребывания',
      en: '1. Five Years of Legal, Continuous Residence',
    },
    subtitle: {
      ru: 'Базовый фильтр: на день электронной подачи в MOS 2.0 должно быть полных 5 лет.',
      en: 'Core prerequisite: you must already have 5 full years on the date of electronic filing in MOS 2.0.',
    },
    keyRules: [
      {
        ru: '5 лет считаются непосредственно назад от даты подписания и отправки заявления в MOS 2.0.',
        en: 'The 5 years are counted strictly backwards from the date you sign and submit the application in MOS 2.0.',
      },
      {
        ru: 'Лимиты выездов: не более 6 месяцев за одну поездку и не более 10 месяцев (~300 дней) суммарно за 5 лет.',
        en: 'Absence limits: no single trip longer than 6 months, and no more than 10 months (~300 days) total over the 5 years.',
      },
      {
        ru: 'Студенческий ВНЖ (стационар/докторантура) засчитывается на 50% — фактический период проверки выездов в таком случае превышает 5 календарных лет.',
        en: 'Student residence permits (full-time degree/PhD) count at 50% — so the actual lookback period for checking absences extends beyond 5 calendar years.',
      },
      {
        ru: 'Ковидные продления виз и карт (2020–2023) являются легальным пребыванием на основании Dz.U. 2020 poz. 374.',
        en: 'COVID-19 extensions of visas and residence cards (2020–2023) count as legal stay under Dz.U. 2020 poz. 374.',
      },
    ],
    watchOut: {
      ru: 'Подаваться заранее («до отпечатков 3–5 месяцев, за это время добежит 5 лет») НЕЛЬЗЯ — 5 лет и 3 года дохода оцениваются именно на момент подачи заявления в MOS.',
      en: 'Do NOT apply early hoping the 5 years will accrue while waiting 3–5 months for biometrics — both the 5-year stay and 3-year income are verified strictly as of the MOS filing date.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'WUW Poznań — Подробный разбор зачёта 5 лет (RU)',
          en: 'WUW Poznań — Detailed 5-Year Stay Counting Guide',
        },
        url: 'https://migrant.poznan.uw.gov.pl/ru/wskazowki/proverte-kakim-obrazom-vashe-prebyvanie-v-polshe-budet-vklyucheno-v-5-letniy-period',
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
        id: 'cn-prep-stay-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Заранее составьте хронологическую таблицу всех выездов с датами, странами и целями поездки — инспекторы сверяют её с базой Straż Graniczna. Если сомневаетесь в старых датах, закажите официальную справку о пересечениях границы в Straż Graniczna.',
          en: 'Prepare a chronological table of all trips with dates, destinations, and purposes in advance — caseworkers cross-check it against Straż Graniczna records. If unsure about older dates, request an official border-crossing certificate from Straż Graniczna.',
        },
      },
    ],
  },
  {
    id: 'prep-income',
    title: {
      ru: '2. Стабильный польский доход (1 010 / 823 zł нетто · 3 года или 2 года для Blue Card)',
      en: '2. Stable Polish Income (1,010 / 823 PLN net · 3 Years or 2 Years for EU Blue Card Mobility)',
    },
    subtitle: {
      ru: 'С 2025 года пороги повышены; важна именно ежемесячная стабильность за все 36 (или 24) месяцев.',
      en: 'Thresholds increased in 2025; month-by-month regularity across all 36 (or 24) months is critical.',
    },
    keyRules: [
      {
        ru: 'Актуальные пороги нетто (после PIT и ZUS): минимум 1 010 zł/мес. для одного человека и минимум 823 zł/мес. на каждого члена семьи (например, семья из 3 человек — от 2 469 zł нетто/мес.). Аренда жилья сверх этой суммы не вычитается.',
        en: 'Current net thresholds (after PIT and ZUS): at least 1,010 PLN/mo. for a single applicant and at least 823 PLN/mo. per household member (e.g., 2,469 PLN net/mo. for a family of 3). Rent is not deducted on top.',
      },
      {
        ru: 'Стандартно требуется подтвердить доход за 36 месяцев (3 полных года) до подачи + сохранять его до вынесения децизии. Для держателей Blue Card (Art. 212 ust. 1 pkt 1) — за 24 месяца (2 года).',
        en: 'Standard requirement is 36 months (3 full years) prior to filing plus continuing through the decision date. For EU Blue Card transfers from another EU state (Art. 212 ust. 1 pkt 1), the period is 24 months (2 years).',
      },
      {
        ru: 'Подтверждение: декларации PIT-37/PIT-36 с UPO, действующие и прошлые договоры (UoP, zlecenie, JDG/B2B), справка о текущей зарплате нетто и справка ZUS US-7 за последние 3 года.',
        en: 'Proof: PIT-37/PIT-36/PIT-28 tax returns with UPO receipts, current and past contracts (UoP, zlecenie, JDG/B2B), current net salary certificate, and ZUS US-7 for the last 3 years.',
      },
      {
        ru: 'Как заказать ZUS US-7 онлайн: войдите на PUE ZUS → «Ubezpieczony» → «Panel ubezpieczonego» → «Usługi» → найдите «Wniosek US-7» (справка о периодах страхования и взносах) и подпишите Profil Zaufany.',
        en: 'How to order ZUS US-7 online: log into PUE ZUS → “Ubezpieczony” → “Panel ubezpieczonego” → “Usługi” → find “Wniosek US-7” (certificate of insurance periods & contributions) and sign with Profil Zaufany.',
      },
    ],
    watchOut: {
      ru: 'Уженды проверяют стабильный польский доход помесячно, а не только годовую сумму в PIT. 1 месяц без дохода обычно проходит, 2 — рискованно, 3+ месяца «провала» — частая причина отказа. Зарубежный доход без налогообложения в Польше обычно не засчитывают.',
      en: 'Offices check stable Polish income month by month, not just annual PIT totals. One empty month usually passes, 2 months is risky, and 3+ months without income frequently lead to refusal. Untaxed foreign income is generally not accepted.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 211 Ustawy o cudzoziemcach',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'WUW Poznań — Что такое стабильный и регулярный доход',
          en: 'WUW Poznań — Definition of Stable & Regular Income',
        },
        url: 'https://migrant.poznan.uw.gov.pl/pl/slownik-pojec/stabilne-i-regularne-zrodlo-dochodu',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-prep-inc-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'dolnoslaskie',
        summary: {
          ru: 'Для JDG на ryczałt инспекторы часто запрашивают пояснение по реальному чистому доходу после вычета ZUS и налога — приложите краткий помесячный расчёт от бухгалтера сразу при подаче.',
          en: 'For JDG sole proprietors on ryczałt, inspectors often ask for a breakdown of actual net income after ZUS and tax — attach a brief monthly accountant summary right at filing.',
        },
      },
      {
        id: 'cn-prep-inc-2',
        period: { ru: 'I кв. 2026', en: '2026 Q1' },
        summary: {
          ru: 'Если доход подкрепляется договором ренты (umowa renty) между родственниками, рекомендуется подать формуляр SD-Z2 в налоговую и приложить подтверждение — уженды стали запрашивать регистрацию такого договора.',
          en: 'If income relies on an annuity contract (umowa renty) between relatives, submit form SD-Z2 to the tax office and attach the confirmation — offices increasingly ask for tax registration proof.',
        },
      },
    ],
  },
  {
    id: 'prep-language',
    title: {
      ru: '3. Знание польского языка на уровне B1+',
      en: '3. Polish Language Proficiency at B1+ Level',
    },
    subtitle: {
      ru: 'Записывайтесь заранее: между сдачей госэкзамена и получением сертификата проходит 3–4,5 месяца.',
      en: 'Register early: expect 3–4.5 months between sitting the state exam and receiving your paper certificate.',
    },
    keyRules: [
      {
        ru: 'Государственный сертификат B1/B2/C1 от Państwowa Komisja (certyfikatpolski.pl).',
        en: 'Official state B1/B2/C1 certificate from Państwowa Komisja (certyfikatpolski.pl).',
      },
      {
        ru: 'Диплом окончания польского вуза (бакалавриат/магистратура) с польским языком обучения.',
        en: 'Bachelor’s or Master’s diploma from a Polish university program taught in Polish.',
      },
      {
        ru: 'Свидетельство об окончании польской школы (при соблюдении актуальных требований 2025–2026 гг.).',
        en: 'Graduation certificate from a Polish school (podstawowa / liceum / technikum) meeting current 2025–2026 rules.',
      },
    ],
    changeNotice: {
      ru: 'После изменений 2025 года дипломы полицеальных школ перестали быть универсальным способом подтвердить B1. Не планируйте подачу по устаревшим советам 2024 года — ориентируйтесь на госэкзамен или диплом вуза.',
      en: 'After the 2025 law changes, post-secondary (policealna) school certificates are no longer a universal B1 shortcut. Plan around the official state exam or a Polish-taught university/school diploma.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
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
          ru: 'certyfikatpolski.pl — Тесты прошлых лет для подготовки',
          en: 'certyfikatpolski.pl — Past Official Exam Papers',
        },
        url: 'https://certyfikatpolski.pl/o-egzaminie/testy-egzaminacyjne-z-poprzednich-lat/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-prep-b1-1',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        summary: {
          ru: 'На экзамен B1 берите именно загранпаспорт (карта побыту или права не подходят — сертификат выписывается по данным паспорта). Для самостоятельной подготовки многим хватает официальных тестов прошлых лет с certyfikatpolski.pl.',
          en: 'Bring your valid passport to the B1 exam (a residence card or driver’s license is not accepted because the certificate uses passport details). Past official tests on certyfikatpolski.pl are often enough for self-study.',
        },
      },
    ],
  },
  {
    id: 'prep-housing-family',
    title: {
      ru: '4. Жильё, страховка, e-Doręczenia и документы семьи',
      en: '4. Housing, Health Insurance, e-Doręczenia & Family Documents',
    },
    subtitle: {
      ru: 'Документы, которые экономят месяцы ожидания и избавляют от повторных wezwań.',
      en: 'Supporting documents that save months of waiting and prevent extra wezwanie rounds.',
    },
    keyRules: [
      {
        ru: 'Право на жильё (tytuł prawny do lokalu): действующий договор аренды (umowa najmu) или акт собственности (akt notarialny / odpis z księgi wieczystej). Один meldunek право на жильё не заменяет!',
        en: 'Legal title to housing (tytuł prawny do lokalu): valid lease (umowa najmu) or ownership deed (akt notarialny / odpis z księgi wieczystej). Address registration (meldunek) alone is NOT sufficient!',
      },
      {
        ru: 'Медицинская страховка: ZUS ZUA + свежий ZUS RCA (для членов семьи — ZUS ZCNA), либо коммерческий полис с покрытием лечения в Польше.',
        en: 'Health insurance: ZUS ZUA + recent ZUS RCA (plus ZUS ZCNA for insured family members), or a private policy covering medical treatment in Poland.',
      },
      {
        ru: 'Настройте электронный ящик e-Doręczenia до подачи: в 2026 году многие уженды отправляют туда децизии и корреспонденцию гораздо быстрее бумажной почты.',
        en: 'Set up your e-Doręczenia mailbox before filing: in 2026 many offices send decisions and requests there much faster than postal mail.',
      },
      {
        ru: 'Для семейных дел (брак/дети): иностранные свидетельства о браке/рождении лучше заранее умейсцовать (umiejscowienie / transkrypcja) в польском USC либо подготовить присяжные переводы.',
        en: 'For family cases (marriage/children): prepare sworn Polish translations of foreign marriage/birth certificates, or transcribe (umiejscowienie) them into the Polish USC registry in advance.',
      },
    ],
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MUW — Зачем заводить ящик e-Doręczenia',
          en: 'MUW — Why Set Up an e-Doręczenia Mailbox',
        },
        url: 'https://migrant.wsc.mazowieckie.pl/pl/komunikaty/zaloz-konto-do-e-doreczen-niezbedne-do-doreczania-pism-i-komunikacji-z-nami',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-prep-fam-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Если вы не хотите, чтобы на пластиковой карте резидента печатали адрес проживания (и потом приходилось менять карту при переезде), не прикладывайте meldunek либо приложите короткое заявление не указывать адрес (учитывайте практику конкретного воеводства).',
          en: 'If you prefer a plastic resident card without a printed address (to avoid replacing the card when moving), omit meldunek or attach a short request not to print the address (subject to regional office practice).',
        },
      },
    ],
  },
];

export const checklistItems: ChecklistItem[] = [
  {
    id: 'chk-passport',
    category: 'identity',
    label: {
      ru: 'Действующий загранпаспорт (скан всех заполненных страниц)',
      en: 'Valid passport (scan of all stamped/used pages & covers)',
    },
    hint: {
      ru: 'Также подготовьте сканы предыдущих паспортов, если в них визы/штампы за последние 5+ лет.',
      en: 'Also scan previous passports if they contain visas or entry/exit stamps from the last 5+ years.',
    },
    priority: 'required',
  },
  {
    id: 'chk-photo',
    category: 'identity',
    label: {
      ru: 'Актуальное биометрическое фото (цифровой файл для MOS 2.0)',
      en: 'Recent biometric photo (digital JPG file for MOS 2.0)',
    },
    hint: {
      ru: 'Не старше 6 месяцев, пропорции 35×45 мм в электронном виде по требованиям Dz.U. 2026 poz. 487.',
      en: 'Taken within the last 6 months, 684 × 883 px JPG under 2.5 MB per Dz.U. 2026 poz. 487.',
    },
    priority: 'required',
  },
  {
    id: 'chk-pz',
    category: 'identity',
    label: {
      ru: 'Активный Profil Zaufany или квалифицированная электронная подпись',
      en: 'Active Profil Zaufany or qualified electronic signature',
    },
    hint: {
      ru: 'Обязательно для подписания и отправки заявления в MOS 2.0 (без подписи черновик удаляется по Art. 225h).',
      en: 'Mandatory to sign and submit in MOS 2.0 (unsigned drafts are deleted under Art. 225h).',
    },
    priority: 'required',
  },
  {
    id: 'chk-edoreczenia',
    category: 'identity',
    label: {
      ru: 'Активированный почтовый ящик e-Doręczenia',
      en: 'Activated e-Doręczenia electronic mailbox',
    },
    hint: {
      ru: 'Ускоряет получение децизии и позволяет удобно отправлять доносы с электронной подписью.',
      en: 'Speeds up receiving decisions and lets you send signed updates/letters to the office.',
    },
    priority: 'recommended',
  },
  {
    id: 'chk-stay-history',
    category: 'stay',
    label: {
      ru: 'Сканы всех карт побыту, децизий и виз за последние 5 лет (или глубже при учёбе)',
      en: 'Scans of all residence cards, decisions, and visas for the last 5+ years',
    },
    hint: {
      ru: 'Если попадает период ковидного продления (2020–2023), запишите ссылку на Dz.U. 2020 poz. 374.',
      en: 'If your stay includes COVID extensions (2020–2023), note the citation Dz.U. 2020 poz. 374.',
    },
    priority: 'required',
  },
  {
    id: 'chk-travel-table',
    category: 'stay',
    label: {
      ru: 'Хронологическая таблица всех выездов из Польши (Oświadczenie o podróżach)',
      en: 'Chronological table of all trips outside Poland (Oświadczenie o podróżach)',
    },
    hint: {
      ru: 'Удобно приложить отдельным PDF в MOS 2.0 — ускоряет проверку 6/10-месячных лимитов.',
      en: 'Handy to attach as a separate PDF in MOS 2.0 — speeds up 6/10-month absence verification.',
    },
    priority: 'recommended',
  },
  {
    id: 'chk-straz-graniczna',
    category: 'stay',
    label: {
      ru: 'Справка о пересечениях границы из Straż Graniczna',
      en: 'Official border-crossing history from Straż Graniczna',
    },
    hint: {
      ru: 'Полезна, если в паспорте нечитаемые штампы, потерян старый паспорт или вы не уверены в датах.',
      en: 'Helpful if stamps are illegible, an old passport was lost, or you are unsure about past dates.',
    },
    priority: 'conditional',
  },
  {
    id: 'chk-pits',
    category: 'income',
    label: {
      ru: 'Декларации PIT-37 / PIT-36 с UPO за последние 3 года (или 2 для Blue Card)',
      en: 'PIT-37 / PIT-36 / PIT-28 tax returns with UPO for the last 3 years (or 2 for EU Blue Card mobility)',
    },
    hint: {
      ru: 'Скачайте с e-Urząd Skarbowy обязательно вместе с файлами подтверждения UPO.',
      en: 'Download from e-Urząd Skarbowy together with the official UPO filing receipts.',
    },
    priority: 'required',
  },
  {
    id: 'chk-current-income',
    category: 'income',
    label: {
      ru: 'Актуальный договор (UoP / B2B / zlecenie) и справка о текущем доходе нетто',
      en: 'Current contract (UoP / B2B / zlecenie) and proof of current net income',
    },
    hint: {
      ru: 'Подтверждает, что стабильный доход выше 1 010 / 823 zł продолжается в текущем году.',
      en: 'Confirms your stable net income above 1,010 / 823 PLN continues in the current year.',
    },
    priority: 'required',
  },
  {
    id: 'chk-zus-us7',
    category: 'income',
    label: {
      ru: 'Справка ZUS US-7 за последние 3 года (заказывается онлайн через PUE ZUS)',
      en: 'ZUS US-7 certificate for the last 3 years (ordered online via PUE ZUS)',
    },
    hint: {
      ru: 'Один из самых частых запросов в wezwaniach — прикладывание сразу экономит 1–2 месяца.',
      en: 'One of the most frequent wezwanie requests — uploading it upfront often saves 1–2 months.',
    },
    priority: 'recommended',
  },
  {
    id: 'chk-us-zus-niezaleganie',
    category: 'income',
    label: {
      ru: 'Справки об отсутствии задолженностей (US и ZUS — zaświadczenie o niezaleganiu)',
      en: 'Tax & ZUS no-arrears certificates (zaświadczenie o niezaleganiu)',
    },
    hint: {
      ru: 'Заказываются бесплатно онлайн через e-Urząd Skarbowy и PUE ZUS (особенно важны для JDG).',
      en: 'Ordered free online via e-Urząd Skarbowy and PUE ZUS (especially important for JDG).',
    },
    priority: 'recommended',
  },
  {
    id: 'chk-jdg-extra',
    category: 'income',
    label: {
      ru: 'Для JDG/B2B: KPiR / Ewidencja przychodów + пояснение по чистому доходу нетто',
      en: 'For JDG/B2B: KPiR / revenue ledger + monthly net income breakdown',
    },
    hint: {
      ru: 'Для ryczałt покажите чистую сумму после вычета ZUS и налога по каждому месяцу.',
      en: 'On ryczałt, show the net amount remaining after ZUS and tax for each month.',
    },
    priority: 'conditional',
  },
  {
    id: 'chk-renta-sdz2',
    category: 'income',
    label: {
      ru: 'Для договора ренты: подтверждение подачи формуляра SD-Z2 в налоговую',
      en: 'For umowa renty: proof of SD-Z2 tax office registration',
    },
    hint: {
      ru: 'Если используете umowa renty в доходе, уженды в 2026 году часто требуют регистрацию в US.',
      en: 'If relying on an annuity contract (umowa renty), offices in 2026 often require US registration.',
    },
    priority: 'conditional',
  },
  {
    id: 'chk-b1',
    category: 'language',
    label: {
      ru: 'Государственный сертификат B1+ (certyfikatpolski.pl) или диплом польского вуза',
      en: 'State B1+ certificate (certyfikatpolski.pl) or Polish-taught university/school diploma',
    },
    hint: {
      ru: 'Убедитесь, что оригинал сертификата на руках и соответствует правилам 2025–2026 годов.',
      en: 'Make sure you hold the original certificate and that it complies with 2025–2026 rules.',
    },
    priority: 'required',
  },
  {
    id: 'chk-housing',
    category: 'housing',
    label: {
      ru: 'Договор аренды (umowa najmu) или акт собственности (tytuł prawny do lokalu)',
      en: 'Lease agreement (umowa najmu) or ownership deed (tytuł prawny do lokalu)',
    },
    hint: {
      ru: 'При собственности можно дополнительно приложить свежий odpis z księgi wieczystej.',
      en: 'For owned property, you can also attach a fresh land-register extract (odpis z księgi wieczystej).',
    },
    priority: 'required',
  },
  {
    id: 'chk-insurance',
    category: 'housing',
    label: {
      ru: 'Подтверждение медстраховки (ZUS ZUA + свежий ZUS RCA / коммерческий полис)',
      en: 'Proof of health insurance (ZUS ZUA + recent ZUS RCA / private policy)',
    },
    hint: {
      ru: 'Если на вашей страховке члены семьи — добавьте ZUS ZCNA.',
      en: 'If family members are covered under your NFZ insurance, include ZUS ZCNA.',
    },
    priority: 'required',
  },
  {
    id: 'chk-family-docs',
    category: 'housing',
    label: {
      ru: 'Для семьи: Oświadczenie o utrzymaniu и умейсцованные акты брака/рождения',
      en: 'For families: Oświadczenie o utrzymaniu and translated/transcribed civil records',
    },
    hint: {
      ru: 'Указывайте в иждивенцах только тех, кого реально содержите (не работающего супруга с доходом).',
      en: 'List as dependents only those you financially support (not a self-supporting working spouse).',
    },
    priority: 'conditional',
  },
  {
    id: 'chk-fee-640',
    category: 'fees',
    label: {
      ru: 'PDF-квитанция оплаты гербового сбора 640 zł (opłata skarbowa)',
      en: 'PDF bank confirmation of the 640 PLN stamp duty (opłata skarbowa)',
    },
    hint: {
      ru: 'Платится заранее на счёт Urząd Miasta (см. инструкцию по оплатам ниже).',
      en: 'Paid in advance to the City Hall (Urząd Miasta) account (see Payments section below).',
    },
    priority: 'required',
  },
];

export const paymentGuides: PaymentGuideItem[] = [
  {
    id: 'pay-640',
    amountLabel: { ru: '640 zł', en: '640 PLN' },
    title: {
      ru: 'Opłata skarbowa — гербовый сбор за выдачу разрешения резидента ЕС',
      en: 'Opłata skarbowa — Stamp duty for EU Long-Term Resident permit',
    },
    whenToPay: {
      ru: 'ДО отправки заявления в MOS 2.0 (PDF-квитанция загружается в анкету).',
      en: 'BEFORE submitting in MOS 2.0 (upload the PDF transfer confirmation with your application).',
    },
    recipientType: {
      ru: 'Счёт Urząd Miasta (городской администрации), соответствующего вашему воеводскому уженду — НЕ счёт уженда воеводского!',
      en: 'The City Hall (Urząd Miasta) account for your voivodeship office — NOT the Voivodeship Office account!',
    },
    transferTitleExample:
      'Opłata skarbowa za udzielenie zezwolenia na pobyt rezydenta długoterminowego UE — [Imię Nazwisko], PESEL [00000000000]',
    importantNote: {
      ru: 'Внимание (2026): при отказе либо прекращении/отзыве дела (umorzenie) оплата 640 zł НЕ возвращается. Всегда сверяйте реквизиты на официальной странице вашего воеводства перед переводом.',
      en: 'Important (2026): the 640 PLN stamp duty is NON-REFUNDABLE on refusal or case withdrawal (umorzenie). Always verify the current IBAN on your voivodeship’s official page before transferring.',
    },
  },
  {
    id: 'pay-100',
    amountLabel: { ru: '100 zł (50 zł льготно)', en: '100 PLN (50 PLN reduced)' },
    title: {
      ru: 'Opłata za wydanie karty pobytu — оплата за изготовление пластиковой карты',
      en: 'Opłata za wydanie karty pobytu — Plastic residence card issuance fee',
    },
    whenToPay: {
      ru: 'Как правило, сразу после получения позитивной децизии (в отдельных воеводствах допускается оплата раньше — проверьте на странице вашего уженда). Льгота 50 zł действует, например, для детей до 16 лет и учащихся.',
      en: 'Typically right after receiving a positive decision (some voivodeships accept it earlier — check your office’s page). The 50 PLN reduced fee applies e.g. to children under 16 and students.',
    },
    recipientType: {
      ru: 'Счёт Urząd Wojewódzki (воеводского уженда) — это ДРУГОЙ банковский счёт, отличный от счёта для 640 zł!',
      en: 'The Voivodeship Office (Urząd Wojewódzki) account — a DIFFERENT bank account from the 640 PLN fee!',
    },
    transferTitleExample:
      'Opłata za wydanie karty pobytu — [Imię Nazwisko], sygnatura sprawy [NUMER SPRAWY]',
    importantNote: {
      ru: 'Отправьте подтверждение оплаты 100 zł в дело сразу после позитивной децизии — без квитанции пластик не отправят в печать.',
      en: 'Send the 100 PLN confirmation to your case right after a positive decision — card printing will not start without it.',
    },
  },
  {
    id: 'pay-17',
    amountLabel: { ru: '17 zł (опционально)', en: '17 PLN (optional)' },
    title: {
      ru: 'Opłata skarbowa za pełnomocnictwo — сбор за доверенность',
      en: 'Opłata skarbowa za pełnomocnictwo — Power of attorney fee',
    },
    whenToPay: {
      ru: 'Только если ваше дело ведёт представитель (юрист/доверенное лицо) по доверенности.',
      en: 'Only if a legal representative (lawyer/proxy) handles your case under a power of attorney.',
    },
    recipientType: {
      ru: 'Тот же счёт Urząd Miasta, что и для гербового сбора 640 zł.',
      en: 'The same City Hall (Urząd Miasta) account used for the 640 PLN stamp duty.',
    },
    transferTitleExample:
      'Opłata skarbowa za pełnomocnictwo — [Imię Nazwisko wnioskodawcy]',
    importantNote: {
      ru: 'Супруг/супруга, родители, дети, братья и сёстры освобождены от уплаты 17 zł за доверенность.',
      en: 'Spouses, parents, children, and siblings are legally exempt from the 17 PLN power of attorney fee.',
    },
  },
];

export const voivodeshipPaymentLinks: VoivodeshipPaymentLink[] = [
  {
    voivodeship: 'mazowieckie',
    paymentPageUrl: 'https://migrant.wsc.mazowieckie.pl/pl/wskazowki/oplaty',
    paymentPageLabel: {
      ru: 'MUW — Официальная страница оплат (migrant.wsc.mazowieckie.pl)',
      en: 'MUW — Official Payments Page (migrant.wsc.mazowieckie.pl)',
    },
    procedurePageUrl:
      'https://migrant.wsc.mazowieckie.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    procedurePageLabel: {
      ru: 'Процедура резидента ЕС (Варшава)',
      en: 'EU Resident Procedure (Warsaw)',
    },
    note: {
      ru: '640 zł платится на счёт Centrum Obsługi Podatnika m.st. Warszawy; 100 zł за пластик — на отдельный счёт Mazowieckiego Urzędu Wojewódzkiego.',
      en: '640 PLN goes to Centrum Obsługi Podatnika m.st. Warszawy; 100 PLN for the plastic card goes to a separate Mazowiecki Urząd Wojewódzki account.',
    },
  },
  {
    voivodeship: 'malopolskie',
    paymentPageUrl: 'https://infoopt.pl/oplaty/',
    paymentPageLabel: {
      ru: 'InfoOPT — Официальная страница оплат (infoopt.pl/oplaty)',
      en: 'InfoOPT — Official Payments Page (infoopt.pl/oplaty)',
    },
    procedurePageUrl: 'https://infoopt.pl/rezydent-dlugoterminowy-ue/',
    procedurePageLabel: {
      ru: 'Процедура резидента ЕС (Краков)',
      en: 'EU Resident Procedure (Kraków)',
    },
    note: {
      ru: 'На странице infoopt.pl/oplaty/ отдельно указаны актуальные счета Urząd Miasta Krakowa (640 zł) и Małopolskiego Urzędu Wojewódzkiego (100 zł).',
      en: 'infoopt.pl/oplaty/ lists both current accounts separately: Urząd Miasta Krakowa (640 PLN) and Małopolski Urząd Wojewódzki (100 PLN).',
    },
  },
  {
    voivodeship: 'dolnoslaskie',
    paymentPageUrl:
      'https://przybysz.duw.pl/cudzoziemcy-pobyt/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue/',
    paymentPageLabel: {
      ru: 'DUW Przybysz — Резидент ЕС и блок оплат (przybysz.duw.pl)',
      en: 'DUW Przybysz — EU Resident & Fees Section (przybysz.duw.pl)',
    },
    note: {
      ru: 'Актуальные счета Urząd Miejski Wrocławia (640 zł) и DUW (100 zł) размещены в разделе «Opłaty» на официальной странице процедуры.',
      en: 'Current accounts for Urząd Miejski Wrocławia (640 PLN) and DUW (100 PLN) are listed under “Opłaty” on the official procedure page.',
    },
  },
  {
    voivodeship: 'pomorskie',
    paymentPageUrl: 'https://wsc.gdansk.uw.gov.pl/pl/wskazowki/oplaty',
    paymentPageLabel: {
      ru: 'PUW Gdańsk — Официальная страница оплат (wsc.gdansk.uw.gov.pl)',
      en: 'PUW Gdańsk — Official Payments Page (wsc.gdansk.uw.gov.pl)',
    },
    procedurePageUrl:
      'https://wsc.gdansk.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    procedurePageLabel: {
      ru: 'Процедура резидента ЕС (Гданьск)',
      en: 'EU Resident Procedure (Gdańsk)',
    },
    note: {
      ru: 'Проверяйте, относится ли ваше дело к Гданьску или к делегатуре в Слупске — для них отличаются городские счета для 640 zł.',
      en: 'Check whether your case falls under Gdańsk or the Słupsk branch — each uses a different city account for the 640 PLN fee.',
    },
  },
  {
    voivodeship: 'wielkopolskie',
    paymentPageUrl:
      'https://migrant.poznan.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    paymentPageLabel: {
      ru: 'WUW Poznań — Процедура и оплаты (migrant.poznan.uw.gov.pl)',
      en: 'WUW Poznań — Procedure & Fees (migrant.poznan.uw.gov.pl)',
    },
    note: {
      ru: '640 zł переводится на счёт Urząd Miasta Poznania (или соответствующего города делегатуры), 100 zł — на счёт Wielkopolskiego Urzędu Wojewódzkiego.',
      en: '640 PLN is transferred to Urząd Miasta Poznania (or the relevant branch city); 100 PLN goes to Wielkopolski Urząd Wojewódzki.',
    },
  },
  {
    voivodeship: 'lodzkie',
    paymentPageUrl:
      'https://www.gov.pl/web/uw-lodzki/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    paymentPageLabel: {
      ru: 'ŁUW Łódź — Официальная страница процедуры и оплат (gov.pl/web/uw-lodzki)',
      en: 'ŁUW Łódź — Official Procedure & Fees (gov.pl/web/uw-lodzki)',
    },
    note: {
      ru: 'На странице процедуры в блоке «Opłaty» указаны оба отдельных счёта: Urząd Miasta Łodzi (640 zł) и Łódzki Urząd Wojewódzki (100 zł).',
      en: 'The “Opłaty” section on the procedure page lists both separate accounts: Urząd Miasta Łodzi (640 PLN) and Łódzki Urząd Wojewódzki (100 PLN).',
    },
  },
  {
    voivodeship: 'podlaskie',
    paymentPageUrl:
      'https://www.gov.pl/web/uw-podlaski/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    paymentPageLabel: {
      ru: 'PUW Białystok — Официальная страница процедуры и оплат (gov.pl/web/uw-podlaski)',
      en: 'PUW Białystok — Official Procedure & Fees (gov.pl/web/uw-podlaski)',
    },
    note: {
      ru: 'Оба счёта (Urząd Miejski w Białymstoku на 640 zł и Podlaski Urząd Wojewódzki на 100 zł) опубликованы прямо в карточке услуги.',
      en: 'Both accounts (Urząd Miejski w Białymstoku for 640 PLN and Podlaski Urząd Wojewódzki for 100 PLN) are published directly on the service page.',
    },
  },
  {
    voivodeship: 'slaskie',
    paymentPageUrl: 'https://www.katowice.uw.gov.pl/wydzial/wydzial-spraw-cudzoziemcow',
    paymentPageLabel: {
      ru: 'ŚUW Katowice — Раздел WSC и реквизиты оплат (katowice.uw.gov.pl)',
      en: 'ŚUW Katowice — WSC Section & Payment Details (katowice.uw.gov.pl)',
    },
    note: {
      ru: 'Сверяйте счёт Urząd Miasta по отделению подачи (Катовице, Бельско-Бяла или Ченстохова) на странице Wydziału Spraw Cudzoziemców.',
      en: 'Verify the exact City Hall account for your local branch (Katowice, Bielsko-Biała, or Częstochowa) on the WSC page.',
    },
  },
];
