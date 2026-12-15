import type {
  MosQuestionableField,
  MosStatusItem,
  MosStep,
  MosTechSpecItem,
} from '../types/content';

export const mosStatusLifecycle: MosStatusItem[] = [
  {
    id: 'status-roboczy',
    statusPl: 'Roboczy',
    tone: 'neutral',
    meaning: {
      ru: 'Черновик: заявление ещё не подписано и не отправлено (юридически подачи нет; по Art. 225h неподписанные черновики удаляются).',
      en: 'Draft: the application has not been signed or submitted yet (legally not filed; unsigned drafts are deleted under Art. 225h).',
    },
  },
  {
    id: 'status-przeslany',
    statusPl: 'Przesłany (UPO)',
    tone: 'neutral',
    meaning: {
      ru: 'Заявление отправлено, сразу выдаётся UPO — дата на UPO фиксирует официальную дату подачи. В загруженных воеводствах (например, Варшава) статус может держаться 1–3 месяца до регистрации дела.',
      en: 'Submitted: a UPO receipt is issued immediately and locks your official filing date. In busy voivodeships (e.g., Warsaw), this status may remain for 1–3 months until registration.',
    },
  },
  {
    id: 'status-braki',
    statusPl: 'Zatwierdzony z brakami formalnymi',
    tone: 'amber',
    meaning: {
      ru: 'НОРМА! Дело принято в работу. Пока вы лично не сдали отпечатки пальцев и не показали оригиналы документов, они формально считаются «браками» — подавать новое заявление НЕ нужно.',
      en: 'NORMAL! Your case is registered. Until you give fingerprints and show original documents in person, they legally count as “formal defects” — do NOT file a new application.',
    },
  },
  {
    id: 'status-zatwierdzony',
    statusPl: 'Zatwierdzony (Zaświadczenie)',
    tone: 'emerald',
    meaning: {
      ru: 'После сдачи отпечатков и устранения формальных пробелов в MOS 2.0 формируется электронное Zaświadczenie о легальном пребывании (аналог прежнего штампа в паспорте).',
      en: 'After biometrics and formal defect clearance, MOS 2.0 issues an electronic Zaświadczenie confirming legal stay (replacing the old passport stamp).',
    },
  },
];

export const mosTechSpecs: MosTechSpecItem[] = [
  {
    id: 'spec-photo',
    label: {
      ru: 'Цифровое фото в MOS 2.0',
      en: 'Digital Photo in MOS 2.0',
    },
    value: {
      ru: 'JPG · ровно 684 × 883 px · до 2,5 MB · не старше 6 мес.',
      en: 'JPG · exact 684 × 883 px · max 2.5 MB · taken ≤ 6 months ago',
    },
    gotcha: {
      ru: 'Неочевидный баг MOS 2.0: хотя в подсказке написано «не менее 684 × 883», загрузчик на практике отклоняет файлы больше 684 × 883 px! Также строго проверяйте пропорции лица в кадре и возьмите 1–2 бумажных фото на отпечатки про запас.',
      en: 'Non-obvious MOS 2.0 quirk: although the tooltip says “at least 684 × 883”, the uploader rejects images larger than 684 × 883 px! Also check strict face proportions and bring 1–2 paper photos to biometrics as backup.',
    },
  },
  {
    id: 'spec-employer',
    label: {
      ru: 'Нужна ли подпись работодателя (Załącznik nr 1)?',
      en: 'Is an Employer Signature (Załącznik nr 1) Required?',
    },
    value: {
      ru: 'НЕТ — для резидента ЕС работодатель ничего в MOS 2.0 не подписывает',
      en: 'NO — employers sign nothing in MOS 2.0 for EU Long-Term Resident',
    },
    gotcha: {
      ru: 'Ссылка на e-mail работодателя для заполнения Załącznik nr 1 в MOS 2.0 касается только ВНЖ по работе (КЧП), а НЕ карты долгосрочного резидента ЕС.',
      en: 'The MOS 2.0 employer email link for Załącznik nr 1 applies only to temporary work-and-residence permits (KCP), NOT to the EU Long-Term Resident permit.',
    },
  },
  {
    id: 'spec-children',
    label: {
      ru: 'Подача на несовершеннолетнего ребёнка',
      en: 'Filing for a Minor Child',
    },
    value: {
      ru: 'Через Subkonto dziecka в аккаунте родителя',
      en: 'Via Subkonto dziecka inside the parent’s MOS 2.0 account',
    },
    gotcha: {
      ru: 'Ребёнку не нужен собственный Profil Zaufany: добавьте subkonto dziecka в настройках вашего MOS 2.0, выберите ребёнка при создании анкеты и подпишите его заявление родительским Profil Zaufany.',
      en: 'A minor does not need their own Profil Zaufany: add a subkonto dziecka in your MOS 2.0 settings, select the child when creating the application, and sign with the parent’s Profil Zaufany.',
    },
  },
  {
    id: 'spec-pdf-korekta',
    label: {
      ru: 'Печатный PDF из MOS 2.0 и исправление ошибок (Korekta)',
      en: 'Printable MOS 2.0 PDF & Correcting Mistakes (Korekta)',
    },
    value: {
      ru: 'После отправки редактировать анкету онлайн нельзя',
      en: 'Once submitted, the online form cannot be edited',
    },
    gotcha: {
      ru: 'Печатная визуализация PDF в MOS 2.0 иногда не показывает часть полей (поездки уходят в отдельный файл Uzupełnienie danych wniosku). Мелкие ошибки исправляются на отпечатках: распечатайте анкету, впишите правки от руки и поставьте подпись возле каждого исправленного пункта.',
      en: 'The MOS 2.0 printable PDF sometimes omits fields (travels move into a separate Uzupełnienie danych wniosku file). Minor typos are fixed at biometrics: print the form, write corrections by hand, and sign next to each corrected field.',
    },
  },
];

export const mosSteps: MosStep[] = [
  {
    id: 'mos-step-1',
    stepNumber: 1,
    title: {
      ru: 'Вход в MOS 2.0 (wnioskimos.cudzoziemcy.gov.pl), Profil Zaufany и Subkonto dziecka',
      en: 'Sign In to MOS 2.0 (wnioskimos.cudzoziemcy.gov.pl), Profil Zaufany & Subkonto dziecka',
    },
    summary: {
      ru: 'Авторизуйтесь в новой системе MOS 2.0, проверьте электронную подпись и (если подаёте ребёнка) заранее добавьте его субконто.',
      en: 'Log into the MOS 2.0 system, verify your electronic signature, and add a child sub-account if filing for a minor.',
    },
    details: [
      {
        ru: 'Используйте официальный адрес подачи wnioskimos.cudzoziemcy.gov.pl (не путайте с информационным порталом mos.cudzoziemcy.gov.pl и коммерческими посредниками).',
        en: 'Use the official filing domain wnioskimos.cudzoziemcy.gov.pl (do not confuse it with the info portal mos.cudzoziemcy.gov.pl or commercial intermediaries).',
      },
      {
        ru: 'Проверьте срок действия Profil Zaufany (или квалифицированной подписи / e-Dowód). По Art. 225h неподписанные заявления удаляются.',
        en: 'Check your Profil Zaufany validity (or qualified e-signature / e-Dowód). Under Art. 225h, unsigned applications are deleted.',
      },
      {
        ru: 'Если вы подаёте несовершеннолетнего ребёнка, сначала добавьте его субконто в настройках профиля MOS 2.0 (Subkonto dziecka) — отдельный Profil Zaufany ребёнку не нужен.',
        en: 'If filing for a minor child, first add a Subkonto dziecka in your MOS 2.0 profile settings — a child does not need a separate Profil Zaufany.',
      },
      {
        ru: 'Укажите актуальный e-mail и телефон — на них приходят уведомления о регистрации дела, вызов на отпечатки и коды доступа к региональным порталам (например, InPOL в Варшаве или SMS в Гданьске).',
        en: 'Enter an up-to-date e-mail and phone number — case registration notices, biometrics invites, and regional portal codes (such as Warsaw InPOL or Gdańsk SMS) are sent there.',
      },
    ],
    commonPitfall: {
      ru: 'Откладывать подачу на последний день легального пребывания: при сбоях Profil Zaufany или сессии MOS 2.0 вы рискуете не успеть подписать заявление.',
      en: 'Waiting until the last day of legal stay: Profil Zaufany or MOS 2.0 session outages can prevent you from signing in time.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MOS 2.0 — Система подачи (wnioskimos.cudzoziemcy.gov.pl)',
          en: 'MOS 2.0 — Filing System (wnioskimos.cudzoziemcy.gov.pl)',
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
    communityNotes: [],
  },
  {
    id: 'mos-step-2',
    stepNumber: 2,
    title: {
      ru: 'Заполнение анкеты (wniosek) резидента ЕС и сверка спорных полей',
      en: 'Completing the EU Long-Term Resident Form (Wniosek) & Tricky Fields',
    },
    summary: {
      ru: 'Выберите «Zezwolenie na pobyt rezydenta długoterminowego UE» и аккуратно заполните каждый блок.',
      en: 'Select “Zezwolenie na pobyt rezydenta długoterminowego UE” and complete each section carefully.',
    },
    details: [
      {
        ru: 'Выберите воеводство по фактическому месту проживания (а не юридическому адресу работодателя).',
        en: 'Choose the voivodeship of your actual residence (not your employer’s registered office).',
      },
      {
        ru: 'Для резидента ЕС работодатель НИЧЕГО не подписывает в MOS 2.0 — требование про ссылку работодателю на Załącznik nr 1 относится только к КЧП (ВНЖ по работе).',
        en: 'For EU Long-Term Resident, your employer signs NOTHING in MOS 2.0 — the Załącznik nr 1 employer link applies only to temporary work permits (KCP).',
      },
      {
        ru: 'Перед заполнением разделов «Poprzednie pobyty», «Data ostatniego wjazdu», «Podróże zagraniczne» и «Członkowie rodziny» обязательно откройте вкладку «Спорные поля анкеты (14)».',
        en: 'Before filling out “Poprzednie pobyty”, “Data ostatniego wjazdu”, “Podróże zagraniczne”, and “Członkowie rodziny”, review the “Questionable Wniosek Fields (14)” tab.',
      },
      {
        ru: 'Сохраняйте черновик после каждого раздела — длительная неактивность сбрасывает сессию.',
        en: 'Save your draft after every section — inactivity resets the browser session.',
      },
    ],
    commonPitfall: {
      ru: 'Выбрать «Pobyt stały» вместо «Pobyt rezydenta długoterminowego UE», либо вписать текущую карту в «Poprzednie pobyty» (из-за чего MOS 2.0 заблокирует дату последнего въезда).',
      en: 'Selecting “Pobyt stały” instead of “Pobyt rezydenta długoterminowego UE”, or entering your current card into “Poprzednie pobyty” (which triggers a date validation block on the last entry date).',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'ISAP — Rozporządzenie MSWiA (Dz.U. 2026 poz. 487)',
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000487',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-mos-step-2',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Если после отправки заметили мелкую опечатку, не подавайте новое заявление — на визите для сдачи отпечатков инспекторы позволяют сдать правки (korekta) на распечатанной анкете с вашей подписью возле каждого исправленного пункта.',
          en: 'If you notice a minor typo after submitting, do not re-file — at biometrics, inspectors accept handwritten corrections (korekta) on a printed copy signed next to each corrected item.',
        },
      },
    ],
  },
  {
    id: 'mos-step-3',
    stepNumber: 3,
    title: {
      ru: 'Загрузка фото (684×883 px), сканов документов и правила электронной подписи',
      en: 'Uploading Photo (684×883 px), Document Scans & E-Signature Rules',
    },
    summary: {
      ru: 'Приложите правильное цифровое фото и максимум документов сразу (паспорт целиком, PIT+UPO, ZUS US-7, B1, договор жилья и квитанцию 640 zł).',
      en: 'Upload a compliant digital photo and as complete a document bundle as possible upfront (full passport, PIT+UPO, ZUS US-7, B1, housing contract, and 640 PLN receipt).',
    },
    details: [
      {
        ru: 'Цифровое фото: формат JPG, не старше 6 месяцев, размер файла до 2,5 MB, разрешение ровно 684 × 883 px (ширина × высота — загрузчик MOS 2.0 на практике не пропускает файлы больше 684 × 883). Проверьте, чтобы лицо не было слишком мелким в кадре.',
        en: 'Digital photo: JPG format, taken within 6 months, max 2.5 MB, exact resolution 684 × 883 px (width × height — MOS 2.0 rejects larger files in practice). Ensure proper face proportions in the frame.',
      },
      {
        ru: 'Скан паспорта: сканируйте все страницы со штампами, визами, разворот с фото и обложки; если за последние 5 лет вы меняли паспорт, желательно приложить также скан страниц предыдущего паспорта (или принести его на отпечатки).',
        en: 'Passport scan: scan all stamped pages, visas, bio-data page, and covers; if you replaced your passport during the last 5 years, also scan the previous passport’s used pages (or bring it to biometrics).',
      },
      {
        ru: 'MOS 2.0 позволяет загружать много файлов (заявители успешно прикрепляют по 20–28 PDF). Объединяйте многостраничные документы в читаемые PDF с именами латиницей («PIT_2024_UPO.pdf», «ZUS_US7.pdf», «Certyfikat_B1.pdf»).',
        en: 'MOS 2.0 supports many attachments (applicants routinely upload 20–28 PDFs). Merge multi-page records into clear Latin-named PDFs (e.g., “PIT_2024_UPO.pdf”, “ZUS_US7.pdf”, “Certyfikat_B1.pdf”).',
      },
      {
        ru: 'Электронные справки (ZUS US-7, e-Urząd Skarbowy niezaleganie, PIT+UPO) загружайте в оригинальном электронном виде — распечатывать и сканировать их не нужно. Сканы бумажных договоров и сертификата B1 подписывать Profil Zaufany также НЕ требуется.',
        en: 'Upload native electronic certificates (ZUS US-7, e-Urząd Skarbowy clearance, PIT+UPO) directly — do not print and re-scan them. Scans of paper contracts and your B1 certificate do NOT need Profil Zaufany signatures.',
      },
      {
        ru: 'Если прикладываете собственное электронное заявление (oświadczenie), подпишите его через Profil Zaufany (картинка подписи в PDF не имеет юридической силы) либо принесите бумажный оригинал с живой подписью на отпечатки.',
        en: 'If uploading a self-authored electronic statement (oświadczenie), sign it with Profil Zaufany (a pasted signature image in PDF is invalid) or bring a wet-signed paper original to biometrics.',
      },
    ],
    commonPitfall: {
      ru: 'Загрузить только минимальный набор без доходов и ZUS US-7 — это почти гарантированно добавит лишний цикл wezwanie. А вот если вы забыли прикрепить обложку или пустую страницу паспорта, не паникуйте и не подавайте заново — сверку сделают на отпечатках.',
      en: 'Uploading only bare-minimum documents without income proof or ZUS US-7 almost guarantees an extra wezwanie cycle. Conversely, if you omitted a passport cover or blank page, do not re-file — originals are verified at biometrics.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MOS — Карточка процедуры резидента ЕС',
          en: 'MOS — EU Long-Term Resident Procedure Sheet',
        },
        url: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-mos-step-3',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'lodzkie',
        summary: {
          ru: 'В кейсах 2026 года, где заявители сразу загружали полный пакет (ZUS US-7, актуальную умову со справкой о доходах, PIT+UPO, таблицу выездов и B1), дела в быстрых воеводствах (Лодзь, Краков) доходили до позитивной децизии за 3–5 месяцев без дополнительных wezwań.',
          en: 'In 2026 cases where applicants uploaded a complete bundle upfront (ZUS US-7, current contract/salary proof, PIT+UPO, travel table, and B1), fast voivodeships (Łódź, Kraków) reached positive decisions in 3–5 months with no extra wezwania.',
        },
      },
    ],
  },
  {
    id: 'mos-step-4',
    stepNumber: 4,
    title: {
      ru: 'Оплата 640 zł, проверка предпросмотра, подписание Profil Zaufany и отправка',
      en: 'Paying 640 PLN, Checking Preview, Signing with Profil Zaufany & Submitting',
    },
    summary: {
      ru: 'Прикрепите PDF-квитанцию 640 zł, проверьте данные (с учётом нюансов PDF-визуализации) и подпишите анкету электронной подписью.',
      en: 'Attach your 640 PLN PDF transfer receipt, review all entries (noting PDF preview quirks), and sign electronically.',
    },
    details: [
      {
        ru: 'Оплата 640 zł делается заранее на счёт Urząd Miasta (актуальные официальные ссылки по 8 воеводствам — в разделе «Подготовка и оплаты»).',
        en: 'Pay the 640 PLN stamp duty in advance to the City Hall (Urząd Miasta) account (official links for 8 voivodeships are in the “Preparations & Payments” section).',
      },
      {
        ru: 'Проверьте итоговые данные перед финальным подписанием — после отправки редактировать онлайн-анкету нельзя. Если в итоговом PDF часть списка поездок скрыта ссылкой «Dane w załączniku», проверьте второй файл «Uzupełnienie danych wniosku» из архива.',
        en: 'Double-check everything before signing — you cannot edit online after submission. If the generated PDF hides travels behind “Dane w załączniku”, check the accompanying “Uzupełnienie danych wniosku” file.',
      },
    ],
    commonPitfall: {
      ru: 'Забыть прикрепить квитанцию 640 zł или ошибочно оплатить её на счёт для пластиковой карты (100 zł). С 2026 года сбор 640 zł не возвращается даже при отзыве дела.',
      en: 'Forgetting the 640 PLN receipt or wiring it to the 100 PLN plastic-card account. Since 2026, the 640 PLN fee is non-refundable even if you withdraw.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'UDSC — Невозвратность 640 zł при отказе/уможении',
          en: 'UDSC — Non-Refundability of 640 PLN on Refusal/Withdrawal',
        },
        url: 'https://www.gov.pl/web/udsc/brak-zwrotu-oplaty-skarbowej-w-przypadku-odmowy-udzielenia-zezwolenia-pobytowego-odmowy-zmiany-zezwolenia-na-pobyt-czasowy-i-prace-odmowy-przedluzenia-wizy-lub-odmowy-wydania-wizy-schengen-na-granicy-i-w-przypadku-umorzenia-postepowania-w-takiej-sprawie',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [],
  },
  {
    id: 'mos-step-5',
    stepNumber: 5,
    title: {
      ru: 'UPO, статусы (Przesłany → Braki formalne → Zaświadczenie) и связь с InPOL',
      en: 'UPO, Statuses (Przesłany → Braki formalne → Zaświadczenie) & InPOL Sync',
    },
    summary: {
      ru: 'Сохраните UPO, не пугайтесь «Przesłany» и «braki formalne», и дождитесь номера дела / кода доступа в региональный портал.',
      en: 'Save your UPO, do not worry about “Przesłany” or “braki formalne”, and await your case number / regional portal access code.',
    },
    details: [
      {
        ru: 'Сразу скачайте UPO и итоговый PDF анкеты — именно дата на UPO является официальной датой подачи (от неё считаются 5 лет пребывания и 3 года дохода).',
        en: 'Immediately download the UPO and final form PDF — the UPO timestamp is your official filing date (used to verify 5-year stay and 3-year income).',
      },
      {
        ru: 'Статус «Przesłany» означает, что уженд ещё не взял дело в обработку (в Варшаве это может длиться 1–3 месяца). Затем дело переходит в «Zatwierdzony z brakami formalnymi» — это НОРМА до сдачи отпечатков пальцев.',
        en: '“Przesłany” means the office has not registered the file yet (1–3 months in Warsaw is normal). Next comes “Zatwierdzony z brakami formalnymi” — normal until biometrics.',
      },
      {
        ru: 'Электронное Zaświadczenie о легальном пребывании (аналог прежнего штампа в паспорте) НЕ выдаётся в момент отправки — оно появляется в MOS 2.0 после сдачи отпечатков пальцев и формальной проверки.',
        en: 'The electronic Zaświadczenie confirming legal stay (replacing the passport stamp) is NOT issued at submission — it appears in MOS 2.0 after biometrics and formal review.',
      },
      {
        ru: 'MOS 2.0 не синхронизируется с InPOL автоматически в ту же минуту: номер дела и код привязки (например, e-mail с кодом InPOL в Варшаве или SMS в Гданьске) приходят позже, по правилам вашего воеводства.',
        en: 'MOS 2.0 does not sync instantaneously with InPOL: your case number and linking code (e.g., InPOL email in Warsaw or SMS in Gdańsk) arrive later according to your voivodeship’s workflow.',
      },
    ],
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MOS 2.0 — Личный кабинет и статусы',
          en: 'MOS 2.0 — Account & Case Statuses',
        },
        url: 'https://wnioskimos.cudzoziemcy.gov.pl/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-mos-step-5',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Сложите оригиналы всех бумажных документов, сканы которых загрузили в MOS 2.0, в отдельную папку (плюс 1–2 бумажных фото и распечатку анкеты на случай правок) — их нужно будет показать инспектору при личном визите на отпечатки.',
          en: 'Keep all paper originals corresponding to your MOS 2.0 scans in one folder (plus 1–2 paper photos and a printed form for potential korekta) — you will present them at biometrics.',
        },
      },
    ],
  },
];

export const mosQuestionableFields: MosQuestionableField[] = [
  {
    id: 'mos-field-poprzednie-pobyty',
    fieldLabelPl: 'D.I.1 · Poprzednie pobyty na terytorium RP',
    title: {
      ru: 'Предыдущие пребывания в Польше (самое запутанное поле MOS 2.0)',
      en: 'Previous Stays in Poland (the Most Confusing Field in MOS 2.0)',
    },
    whatToWrite: {
      ru: 'Указывайте хронологически ваши ПРОШЛЫЕ правовые основания пребывания в Польше: например, «01.01.2020–01.01.2021 — wiza krajowa», «02.01.2021–01.06.2021 — pobyt na podstawie złożonego wniosku (stempel)», «02.06.2021–01.06.2024 — zezwolenie na pobyt czasowy i pracę, karta nr ...». Текущую действующую карту (с датой окончания в будущем) сюда НЕ вписывают — она идёт в отдельный блок «Aktualny pobyt».',
      en: 'List your PAST legal bases of stay in Poland chronologically: e.g., “01.01.2020–01.01.2021 — wiza krajowa”, “02.01.2021–01.06.2021 — pobyt na podstawie złożonego wniosku (stempel)”, “02.06.2021–01.06.2024 — zezwolenie na pobyt czasowy i pracę, karta nr ...”. Do NOT put your current valid card (expiring in the future) here — it belongs in “Aktualny pobyt”.',
    },
    watchOut: {
      ru: 'Встроенная подсказка в MOS 2.0 в 2026 году содержала запутанный пример про короткие поездки — не путайте этот блок с выездами за границу (для выездов есть отдельный следующий раздел). Если вписать сюда текущую карту «до сегодняшнего дня», MOS 2.0 выдаст ошибку валидации в следующем поле даты последнего въезда!',
      en: 'MOS 2.0’s built-in tooltip in 2026 showed a confusing short-trip example — do not confuse this table with foreign travels (which have their own section). Entering your current stay “up to today” here triggers a validation error in the next last-entry date field!',
    },
    communityTip: {
      ru: 'По ответу Малопольского уженда в 2026 году разработчики MOS признали неточность контекстной подсказки; корректная практика — перечислять именно прошлые основания пребывания (визы, карты, периоды на печати / COVID Dz.U. 2020 poz. 374), не дробя их на туристические отпуска.',
      en: 'Per Lesser Poland office guidance in 2026, MOS developers acknowledged the misleading tooltip; standard practice is listing past legal stay bases (visas, residence cards, stamp periods / COVID Dz.U. 2020 poz. 374) without splitting them by vacations.',
    },
  },
  {
    id: 'mos-field-ostatni-wjazd',
    fieldLabelPl: 'D.I · Data ostatniego wjazdu na terytorium RP',
    title: {
      ru: 'Дата последнего въезда в Польшу (и как исправить ошибку валидации в MOS 2.0)',
      en: 'Date of Last Entry into Poland (and How to Fix the MOS 2.0 Validation Error)',
    },
    whatToWrite: {
      ru: 'Указывайте точную дату вашего самого последнего по времени въезда на территорию Польши из ЛЮБОЙ другой страны (включая возвращение из отпуска в другой стране Шенгена). На дату подачи заявления вы физически должны находиться в Польше.',
      en: 'Enter the exact date of your most recent physical entry into Poland from ANY other country (including returning from a trip within the Schengen Area). You must be physically present in Poland on the filing date.',
    },
    watchOut: {
      ru: 'Частая ошибка MOS 2.0 в 2026 году: «Data ostatniego wjazdu na terytorium RP powinna być późniejsza niż ostatnia data wyjazdu wskazana w sekcji Poprzednie pobyty». Она возникает, если вы ошибочно вписали текущий побыт (или дату «до сегодня») в предыдущую таблицу «Poprzednie pobyty» — удалите текущий побыт оттуда и перенесите его в «Aktualny pobyt».',
      en: 'Common 2026 MOS 2.0 error: “Data ostatniego wjazdu na terytorium RP powinna być późniejsza niż ostatnia data wyjazdu wskazana w sekcji Poprzednie pobyty.” This happens if you mistakenly listed your current stay in “Poprzednie pobyty” — remove it from there and enter it under “Aktualny pobyt”.',
    },
    communityTip: {
      ru: 'Если вы вообще не выезжали из Польши все 5 лет, указывайте дату вашего первого въезда 5+ лет назад, а в «Poprzednie pobyty» оставляйте только реально завершённые более ранние визы/поездки.',
      en: 'If you never left Poland during the entire 5 years, enter your initial entry date 5+ years ago and keep only genuinely concluded prior visits/visas in “Poprzednie pobyty”.',
    },
  },
  {
    id: 'mos-field-wyjazdy',
    fieldLabelPl: 'Podróże i pobyty zagraniczne (ostatnie 5 lat)',
    title: {
      ru: 'Выезды за границу, однодневные развороты и период >5 лет при учёбе',
      en: 'Foreign Travels, Same-Day Border Turnarounds & >5-Year Study Lookback',
    },
    whatToWrite: {
      ru: 'Вносите все поездки за пределы Польши (включая Шенген) за 5 лет до подачи с датами выезда, возврата, страной и целью (например, «turystyka», «wizyta rodzinna», «delegacja służbowa»). Если вы засчитываете студенческий ВНЖ (50%), укажите выезды за весь расчётный период, формирующий ваши 5 лет.',
      en: 'List every trip outside Poland (including Schengen) over the 5 years before filing with departure/return dates, country, and purpose (e.g., “turystyka”, “wizyta rodzinna”, “delegacja służbowa”). If counting 50% student stay, cover the full qualifying period.',
    },
    watchOut: {
      ru: 'Если у вас была ситуация с разворотом на границе и повторным выездом в тот же день, интерфейс MOS может блокировать пересекающиеся даты («дата въезда раньше даты выезда»). Также в итоговом PDF список поездок иногда выносится в отдельный файл «Uzupełnienie danych wniosku».',
      en: 'Same-day border turnarounds can trigger MOS date-overlap errors. Also, the generated PDF sometimes moves the travel table into a separate “Uzupełnienie danych wniosku” attachment.',
    },
    communityTip: {
      ru: 'При технических ограничениях валидации дат в MOS участники прикладывают отдельное «Oświadczenie o podróżach zagranicznych» в PDF с полной таблицей и коротким пояснением для инспектора (шаблон есть в разделе «Словарь и шаблоны»).',
      en: 'When hitting MOS date-validation limits, applicants attach a separate “Oświadczenie o podróżach zagranicznych” PDF with the complete table and brief note (template available in “Glossary & Templates”).',
    },
  },
  {
    id: 'mos-field-karalnosc',
    fieldLabelPl: 'E · Karalność / Informacja o karalności',
    title: {
      ru: 'Судимость, справка KRK и нужно ли указывать обычные штрафы (mandaty)',
      en: 'Criminal Record, KRK Certificate & Ordinary Fines (Mandaty)',
    },
    whatToWrite: {
      ru: 'Если у вас нет уголовной судимости и открытых уголовных производств, просто отметьте «Nie» — покупать справку о несудимости (KRK за 30 zł в суде) для подачи на резидента ЕС НЕ требуется. Обычные административные штрафы ПДД или за безбилетный проезд (mandaty) — это wykroczenia, а не уголовные преступления (przestępstwa).',
      en: 'If you have no criminal convictions or pending criminal proceedings, simply select “Nie” — you do NOT need to buy a 30 PLN KRK criminal-record certificate. Routine traffic or transit tickets (mandaty) are minor offenses (wykroczenia), not criminal convictions (przestępstwa).',
    },
    watchOut: {
      ru: 'Пункт «Informacja o karalności» в стартовом чек-листе MOS 2.0 относится только к тем, кто реально был осуждён (чтобы подготовить копии приговоров). Однако неоплаченные штрафы лучше погасить заранее (проверить активные мандаты можно в личном кабинете на gov.pl по PESEL).',
      en: 'The “Informacja o karalności” checklist item in MOS 2.0 applies only if you actually have convictions (to prepare court judgments). Still, pay any unpaid fines beforehand (check active mandaty on gov.pl via PESEL).',
    },
    communityTip: {
      ru: 'Уженд сам направляет запросы в полицию, Пограничную службу (SG) и ABW в ходе рассмотрения дела — приносить бумажную справку KRK «на всякий случай» не нужно.',
      en: 'The office automatically queries Police, Border Guard (SG), and ABW during processing — there is no need to attach a paper KRK certificate “just in case”.',
    },
  },
  {
    id: 'mos-field-rodzice-urodzenie',
    fieldLabelPl: 'A · Dane rodziców & Miejsce / Kraj urodzenia',
    title: {
      ru: 'Имена родителей, девичья фамилия матери (без отчества) и место рождения (СССР)',
      en: 'Parents’ Names, Mother’s Maiden Name (No Patronymics) & Birthplace',
    },
    whatToWrite: {
      ru: 'В Польше не используется отчество: для идентификации заполняют имя отца (imię ojca), имя матери (imię matki) и девичью фамилию матери (nazwisko rodowe matki) латиницей. Место и страну рождения указывайте латиницей в соответствии с загранпаспортом / свидетельством о рождении.',
      en: 'Poland does not use patronymics: identification relies on father’s first name (imię ojca), mother’s first name (imię matki), and mother’s maiden name (nazwisko rodowe matki) in Latin script. Enter birthplace and country matching your passport / birth certificate.',
    },
    watchOut: {
      ru: 'Очень важно использовать одинаковую латинскую транслитерацию имени отца, имени матери и девичьей фамилии матери во всех польских документах (wniosek, PESEL, будущая транскрипция в USC и гражданство) — расхождение в одной букве потом создаёт лишние запросы на корректировку актов.',
      en: 'Keep identical Latin spelling for your parents’ names and mother’s maiden name across all Polish records (wniosek, PESEL, future USC transcription, and citizenship) — even a one-letter mismatch creates extra rectification work later.',
    },
    communityTip: {
      ru: 'Если мать несколько раз меняла фамилию (брак/развод), в поле «nazwisko rodowe matki» всегда указывается именно её фамилия при рождении (девичья).',
      en: 'If your mother changed her surname through marriage/divorce, “nazwisko rodowe matki” always means her birth (maiden) surname.',
    },
  },
  {
    id: 'mos-field-subkonto-dziecka',
    fieldLabelPl: 'Subkonto dziecka — wniosek małoletniego w MOS 2.0',
    title: {
      ru: 'Почему MOS 2.0 подставляет имя родителя и как подать анкету за ребёнка',
      en: 'Why MOS 2.0 Auto-Fills the Parent’s Name & How to File for a Child',
    },
    whatToWrite: {
      ru: 'На каждого члена семьи (включая детей) подаётся отдельное заявление. Чтобы создать анкету за несовершеннолетнего ребёнка: зайдите в настройки вашего аккаунта MOS 2.0 → добавьте «Subkonto dziecka» → при создании нового wniosku выберите ребёнка из выпадающего списка → подпишите заявление родительским Profil Zaufany.',
      en: 'Each family member (including children) requires a separate application. To file for a minor: open MOS 2.0 account settings → add “Subkonto dziecka” → select the child from the dropdown when creating a new wniosek → sign with the parent’s Profil Zaufany.',
    },
    watchOut: {
      ru: 'Если попытаться создать второй wniosek без добавления subkonto dziecka, система заблокирует личные данные и будет автоматически подставлять имя и фамилию родителя.',
      en: 'If you create a second wniosek without adding a subkonto dziecka first, MOS 2.0 locks the identity fields to the parent’s own name.',
    },
    communityTip: {
      ru: 'По опыту 2026 года, отдельный Profil Zaufany на несовершеннолетнего ребёнка делать не нужно — родительская подпись в MOS 2.0 через subkonto работает штатно.',
      en: 'In 2026 practice, minors do not need their own Profil Zaufany — signing with the parent’s Profil Zaufany via subkonto works seamlessly.',
    },
  },
  {
    id: 'mos-field-organ-wydajacy',
    fieldLabelPl: 'B · Dokument podróży — Organ wydający',
    title: {
      ru: 'Орган выдачи паспорта (кириллица или цифровой код в новом паспорте)',
      en: 'Passport Issuing Authority (Non-Latin Text or Numeric Code)',
    },
    whatToWrite: {
      ru: 'Переписывайте название органа латиницей точно так, как указано в паспорте (например, «MINISTRY OF INTERNAL AFFAIRS» или «MVD 77001»). Если в новом паспорте вместо текста стоит только цифровой/буквенный код органа (в правом нижнем углу страницы с фото) — впишите этот код.',
      en: 'Copy the issuing authority in Latin characters exactly as printed in your passport (e.g., “MINISTRY OF INTERNAL AFFAIRS” or “MVD 77001”). If your passport prints only an alphanumeric authority code (bottom-right of the photo page), enter that code.',
    },
    watchOut: {
      ru: 'Не переводите код органа произвольно на польский и не используйте кириллицу — анкета заполняется латиницей.',
      en: 'Do not translate the authority code arbitrarily into Polish and do not use Cyrillic — fill the form in Latin script.',
    },
  },
  {
    id: 'mos-field-zawod',
    fieldLabelPl: 'A.17 · Zawód wykonywany',
    title: {
      ru: 'Профессия (когда длинное название должности не помещается в поле)',
      en: 'Occupation (When a Long Job Title Exceeds the Character Limit)',
    },
    whatToWrite: {
      ru: 'Поле имеет жёсткий лимит символов. Если полная должность (например, «Senior Full-Stack Software Engineer») не влезает, напишите лаконичный польский эквивалент: «Programista», «Specjalista IT», «Inżynier oprogramowania», «Specjalista».',
      en: 'This field has a strict character cap. If your full job title (e.g., “Senior Full-Stack Software Engineer”) does not fit, use a concise Polish equivalent: “Programista”, “Specjalista IT”, “Inżynier oprogramowania”, or “Specjalista”.',
    },
    communityTip: {
      ru: 'Инспекторам важно общее соответствие вашей деятельности (которое подтверждается договорами и PIT), а не дословный перевод корпоративного грейда.',
      en: 'Caseworkers care about general alignment with your contracts and PIT returns, not a literal translation of corporate seniority titles.',
    },
  },
  {
    id: 'mos-field-obywatelstwo',
    fieldLabelPl: 'Obywatelstwo / Inne posiadane obywatelstwa',
    title: {
      ru: 'Наличие второго гражданства',
      en: 'Dual or Multiple Citizenships',
    },
    whatToWrite: {
      ru: 'По действующим правилам анкеты необходимо честно указать все имеющиеся гражданства, даже если предыдущие карты побыту вы получали по паспорту только одной из стран.',
      en: 'Under current rules you must truthfully declare all citizenships you hold, even if prior Polish residence cards were issued under only one passport.',
    },
    watchOut: {
      ru: 'Сокрытие второго гражданства при проверке службами (ABW/SG) может создать куда больше проблем, чем его корректное указание в анкете.',
      en: 'Omitting a second citizenship during security checks (ABW/SG) creates far greater risk than declaring it transparently.',
    },
  },
  {
    id: 'mos-field-tytul-prawny',
    fieldLabelPl: 'Tytuł prawny do zajmowanego lokalu',
    title: {
      ru: 'Право пользования жильём (аренда vs собственность, księga wieczysta и подпись от фирмы/агента)',
      en: 'Legal Title to Housing (Lease vs Ownership, Land Register & Agency Signatures)',
    },
    whatToWrite: {
      ru: 'Выберите/укажите фактическое правовое основание: «Umowa najmu» (аренда), «Prawo własności — Akt notarialny» (собственность) или «Umowa użyczenia» (для близких родственников). При собственности прикладывайте акт нотариальный и свежий электронный odpis z księgi wieczystej.',
      en: 'State your actual legal basis: “Umowa najmu” (lease), “Prawo własności — Akt notarialny” (ownership), or “Umowa użyczenia” (close relatives). For owned property, attach the notarial deed and a fresh electronic odpis z księgi wieczystej.',
    },
    watchOut: {
      ru: 'Справка о прописке (meldunek) сама по себе НЕ является tytułem prawnym do lokalu — всегда нужен договор или акт собственности. Если договор аренды подписан не самим владельцем, а его представителем (pełnomocnik / агентство), уженд может потребовать копию доверенности и номер księgi wieczystej для проверки права собственности.',
      en: 'Address registration (meldunek) is NOT a legal housing title — you always need a contract or deed. If a lease was signed by an agent/proxy (pełnomocnik) rather than the owner, the office may ask for the proxy’s power of attorney and the księga wieczysta number.',
    },
    communityTip: {
      ru: 'В 2026 году в Кракове инспекторы отдельно сверяли, подписана ли umowa najmu именно владельцем квартиры — указание номера księgi wieczystej и приложение доверенности представителя снимает этот вопрос.',
      en: 'In Kraków in 2026, inspectors specifically checked whether the lease was signed by the legal owner — adding the księga wieczysta number and proxy authorization avoids delays.',
    },
  },
  {
    id: 'mos-field-adres-karta',
    fieldLabelPl: 'Adres zameldowania / druk adresu na karcie pobytu',
    title: {
      ru: 'Как получить карту резидента БЕЗ адреса (чтобы не менять при переезде)',
      en: 'Getting a Resident Card WITHOUT a Printed Address (to Avoid Replacement on Moving)',
    },
    whatToWrite: {
      ru: 'Адрес фактического проживания (adres zamieszkania) и адрес для корреспонденции в анкете указывать обязательно. А вот справку о мельдунке (zaświadczenie o zameldowaniu) многие заявители сознательно НЕ прикладывают, либо прикладывают заявление с просьбой не печатать адрес на карте.',
      en: 'You must fill in your actual residence and correspondence address on the form. However, many applicants intentionally omit a meldunek certificate or attach a written request not to print an address on the plastic card.',
    },
    watchOut: {
      ru: 'Практика зависит от воеводства: в части ужендов, если в деле лежит действующий meldunek (особенно с электронной подписью), адрес всё равно напечатают на карте.',
      en: 'Practice varies by voivodeship: if a valid meldunek is in your file, some offices still print the address on the card.',
    },
    communityTip: {
      ru: 'Если у вас нет собственного жилья и возможен переезд в ближайшие 5 лет, уточните на отпечатках возможность выпуска карты без адреса — шаблон заявления есть в разделе «Словарь и шаблоны».',
      en: 'If you rent and might move within the next 5 years, confirm the no-address option at biometrics — a Polish request template is in “Glossary & Templates”.',
    },
  },
  {
    id: 'mos-field-rodzina-dochod',
    fieldLabelPl: 'Członkowie rodziny pozostający na utrzymaniu / Źródła dochodu',
    title: {
      ru: 'Кого вписывать в иждивенцы и как указывать доход семьи',
      en: 'Who Counts as a Dependent & How to Declare Household Income',
    },
    whatToWrite: {
      ru: 'В «члены семьи на вашем содержании» вписывайте тех, кто финансово зависит от вас (например, детей или неработающего супруга). Если оба супруга работают и сами себя обеспечивают, вписывать работающего супруга как иждивенца и прикладывать его PIT не требуется — но если супруг был на вашем содержании часть последних 3 лет, лучше честно отразить это в пояснении.',
      en: 'List under dependents those who rely on you financially (e.g., children or a non-working spouse). If both spouses work and support themselves, you do not need to list the working spouse as a dependent — though if they were supported by you during part of the last 3 years, clarify that transparently.',
    },
    watchOut: {
      ru: 'Каждый указанный иждивенец увеличивает требуемый ежемесячный порог дохода на +823 zł нетто (например, заявитель + 2 ребёнка = 3 × 823 = 2 469 zł нетто каждый месяц).',
      en: 'Each listed dependent raises your required monthly net threshold by +823 PLN (e.g., applicant + 2 children = 3 × 823 = 2,469 PLN net every month).',
    },
    communityTip: {
      ru: 'Если один супруг подаётся на резидента на основании дохода второго супруга (совместный PIT или JDG на ryczałt при общности имущества), приложите PIT за 3 года, документы о доходе супруга, свидетельство о браке и Oświadczenie o utrzymaniu rodziny.',
      en: 'If one spouse applies based on the other spouse’s income (joint PIT or ryczałt JDG under marital community property), attach 3 years of PIT, the spouse’s income proof, marriage certificate, and Oświadczenie o utrzymaniu rodziny.',
    },
  },
  {
    id: 'mos-field-podpis-zalaczniki',
    fieldLabelPl: 'Załączniki — podpis elektroniczny w MOS 2.0 vs e-Doręczenia',
    title: {
      ru: 'Нужно ли подписывать каждый скан через Profil Zaufany?',
      en: 'Do You Need to Sign Every Scan with Profil Zaufany?',
    },
    whatToWrite: {
      ru: 'Для бумажных документов с живыми подписями (умова, сертификат B1, договор аренды) достаточно загрузить обычный скан PDF/JPG — подписывать их через Profil Zaufany НЕ нужно (оригиналы вы покажете на отпечатках). Электронные справки (ZUS US-7, PIT+UPO, niezaleganie US) загружайте как есть в исходном электронном формате. Электронная подпись обязательна для самой анкеты MOS 2.0, собственных электронных oświadczeń и писем через e-Doręczenia.',
      en: 'For paper documents with wet signatures (contracts, B1 certificate, lease), upload plain PDF/JPG scans — do NOT sign them with Profil Zaufany (originals are checked at biometrics). Upload native e-certificates (ZUS US-7, PIT+UPO, tax clearance) as-is. E-signatures are mandatory for the MOS 2.0 form itself, your own electronic statements (oświadczenia), and letters sent via e-Doręczenia.',
    },
    watchOut: {
      ru: 'Вставленная картинка подписи в PDF (через Adobe/PandaDoc «заполнить и подписать») НЕ признаётся цифровой подписью польскими ужендами — подписывайте через Profil Zaufany (podpis.gov.pl) либо приносите бумажный оригинал с ручной подписью.',
      en: 'Pasting an image of your handwritten signature into a PDF (Adobe/PandaDoc Fill & Sign) is NOT a valid Polish e-signature — use Profil Zaufany (gov.pl) or bring a wet-signed paper original.',
    },
  },
  {
    id: 'mos-field-braki-korekta',
    fieldLabelPl: 'Status: ZATWIERDZONY Z BRAKAMI FORMALNYMI & Korekta',
    title: {
      ru: 'Что делать при статусе «braki formalne» и как исправить ошибку после отправки (Korekta)',
      en: 'What “Braki Formalne” Means & How to Correct Mistakes After Filing (Korekta)',
    },
    whatToWrite: {
      ru: 'Статус «Zatwierdzony z brakami formalnymi» сразу после регистрации в MOS 2.0 не означает, что вы ошиблись — отпечатки пальцев и сверка оригиналов формально считаются «браками» до вашего визита. Ждите приглашения на биометрию (или письма с перечнем недостающих документов).',
      en: 'Seeing “Zatwierdzony z brakami formalnymi” right after MOS 2.0 registration does not mean you made a mistake — missing fingerprints and original verification count as formal defects until your appointment. Wait for the biometrics invite.',
    },
    watchOut: {
      ru: 'После отправки в MOS 2.0 онлайн-анкету уже нельзя отредактировать, а отзывать дело ради мелкой опечатки нельзя (сбор 640 zł сгорит и не вернётся).',
      en: 'You cannot edit the online form after submission, and withdrawing over a minor typo forfeits your 640 PLN fee permanently.',
    },
    communityTip: {
      ru: 'Проверенный способ исправления (korekta) в 2026 году: распечатайте отправленный wniosek из MOS 2.0, аккуратно впишите верные данные от руки, поставьте свою подпись рядом с каждым исправленным пунктом и отдайте инспектору на отпечатках (или отправьте пояснение через e-Doręczenia после получения номера дела).',
      en: 'Proven 2026 korekta method: print your submitted MOS 2.0 wniosek, neatly write the corrected entries by hand, sign next to each change, and hand it to the inspector at biometrics (or send a signed note via e-Doręczenia once you have a case number).',
    },
  },
];
