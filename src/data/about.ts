import type { AboutResourceItem } from '../types/content';

export const COMMUNITY_CHAT_URL = 'https://t.me/kartarezydenta';

export const aboutSources: AboutResourceItem[] = [
  // Community
  {
    id: 'src-community-chat',
    group: 'community',
    title: {
      ru: 'Чат сообщества «Карта резидента ЕС (Польша)»',
      en: 'Community Chat: EU Long-Term Resident Permit (Poland)',
    },
    description: {
      ru: 'Публичный чат заявителей, на основе которого (78 739 сообщений за 2025–2026 гг. для статистики и вся история 2024–2026 гг. для шаблонов писем и FAQ) собраны агрегированные сроки, практические заметки и обезличенные заготовки писем — без имён участников и без ссылок на отдельные сообщения.',
      en: 'Public applicant community chat used to compile aggregated 2025–2026 timeline statistics (78,739 messages), practical notes, and sanitized Polish letter templates from 2024–2026 history — with zero user identifiers and zero links to individual messages.',
    },
    url: COMMUNITY_CHAT_URL,
    badge: { ru: 'Сообщество', en: 'Community' },
  },

  // Legislation
  {
    id: 'src-isap',
    group: 'legislation',
    title: {
      ru: 'ISAP (Sejm RP) — Официальная база актов Республики Польша',
      en: 'ISAP (Sejm RP) — Official Polish Legislation Database',
    },
    description: {
      ru: 'Ustawa z dnia 12 grudnia 2013 r. o cudzoziemcach (Dz.U. 2013 poz. 1650), постановление об обязательном MOS 2.0 (Dz.U. 2026 poz. 487) и ковидный спецзакон (Dz.U. 2020 poz. 374).',
      en: 'Act of 12 December 2013 on Foreigners (Dz.U. 2013 poz. 1650), mandatory MOS 2.0 regulation (Dz.U. 2026 poz. 487), and the COVID-19 stay extension act (Dz.U. 2020 poz. 374).',
    },
    url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20130001650',
    badge: 'ISAP',
  },
  {
    id: 'src-sip-lex',
    group: 'legislation',
    title: {
      ru: 'SIP LEX — Актуальные редакции статей законов',
      en: 'SIP LEX — Current Consolidated Statutory Articles',
    },
    description: {
      ru: 'Прямые ссылки на актуальные статьи Ustawy o cudzoziemcach (Art. 108, 195, 211–215), KPA (Art. 37, 41, 73, 127, 127a), Ustawy o języku polskim (Art. 11a) и Ustawy o obywatelstwie polskim (Art. 30).',
      en: 'Direct references to current articles of the Act on Foreigners (Art. 108, 195, 211–215), Code of Administrative Procedure KPA (Art. 37, 41, 73, 127, 127a), Polish Language Act (Art. 11a), and Polish Citizenship Act (Art. 30).',
    },
    url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
    badge: 'SIP LEX',
  },

  // Official Portals & Voivodeships
  {
    id: 'src-udsc',
    group: 'officialPortals',
    title: {
      ru: 'Urząd do Spraw Cudzoziemców (UDSC)',
      en: 'Office for Foreigners (UDSC)',
    },
    description: {
      ru: 'Официальные разъяснения ведомства по процедурам легализации, Q&A по MOS 2.0 и правилам невозвратности гербового сбора 640 zł.',
      en: 'Official agency guidance on residence procedures, MOS 2.0 Q&A, and non-refundability of the 640 PLN stamp duty.',
    },
    url: 'https://www.gov.pl/web/udsc',
    badge: 'gov.pl',
  },
  {
    id: 'src-mos-info',
    group: 'officialPortals',
    title: {
      ru: 'Информационный портал MOS (mos.cudzoziemcy.gov.pl)',
      en: 'MOS Information Portal (mos.cudzoziemcy.gov.pl)',
    },
    description: {
      ru: 'Официальные карточки процедур и перечни документов для долгосрочного резидента ЕС.',
      en: 'Official procedure sheets and document lists for the EU Long-Term Resident permit.',
    },
    url: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    badge: 'MOS',
  },
  {
    id: 'src-muw',
    group: 'officialPortals',
    title: {
      ru: 'Mazowiecki Urząd Wojewódzki (Варшава) — InPOL & Migrant WSC',
      en: 'Masovian Voivodeship Office (Warsaw) — InPOL & Migrant WSC',
    },
    description: {
      ru: 'Инструкции по подаче, pismo przewodnie, e-Doręczenia, страница оплат и портал InPOL.',
      en: 'Filing guides, cover letters (pismo przewodnie), e-Doręczenia, official payments page, and the InPOL portal.',
    },
    url: 'https://migrant.wsc.mazowieckie.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    badge: 'Mazowieckie',
  },
  {
    id: 'src-infoopt',
    group: 'officialPortals',
    title: {
      ru: 'Małopolski Urząd Wojewódzki (Краков) — InfoOPT',
      en: 'Lesser Poland Voivodeship Office (Kraków) — InfoOPT',
    },
    description: {
      ru: 'Официальная процедура, страница оплат (infoopt.pl/oplaty/) и условия сохранения статуса резидента ЕС.',
      en: 'Official procedure page, payments page (infoopt.pl/oplaty/), and rules for keeping EU Long-Term Resident status.',
    },
    url: 'https://infoopt.pl/rezydent-dlugoterminowy-ue/',
    badge: 'Małopolskie',
  },
  {
    id: 'src-duw',
    group: 'officialPortals',
    title: {
      ru: 'Dolnośląski Urząd Wojewódzki (Вроцлав) — Przybysz',
      en: 'Lower Silesian Voivodeship Office (Wrocław) — Przybysz',
    },
    description: {
      ru: 'Портал процедур, статусов дел и производства карт побыту Нижнесилезского воеводства.',
      en: 'Procedures, case status portal, and post-decision residence card production updates for Lower Silesia.',
    },
    url: 'https://przybysz.duw.pl/cudzoziemcy-pobyt/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue/',
    badge: 'Dolnośląskie',
  },
  {
    id: 'src-puw-gdansk',
    group: 'officialPortals',
    title: {
      ru: 'Pomorski Urząd Wojewódzki (Гданьск) — WSC Gdańsk',
      en: 'Pomeranian Voivodeship Office (Gdańsk) — WSC Gdańsk',
    },
    description: {
      ru: 'Карточка процедуры долгосрочного резидента ЕС и актуальные страницы оплат Поморского воеводства.',
      en: 'EU Long-Term Resident procedure card and official fee pages for Pomerania.',
    },
    url: 'https://wsc.gdansk.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    badge: 'Pomorskie',
  },
  {
    id: 'src-wuw-poznan',
    group: 'officialPortals',
    title: {
      ru: 'Wielkopolski Urząd Wojewódzki (Познань) — Migrant Poznań',
      en: 'Greater Poland Voivodeship Office (Poznań) — Migrant Poznań',
    },
    description: {
      ru: 'Официальный гид по подсчёту 5-летнего периода пребывания (в т.ч. на русском языке) и правила оплат.',
      en: 'Official guide to calculating the 5-year stay requirement and regional fee rules.',
    },
    url: 'https://migrant.poznan.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    badge: 'Wielkopolskie',
  },
  {
    id: 'src-luw-lodz',
    group: 'officialPortals',
    title: {
      ru: 'Łódzki Urząd Wojewódzki (Лодзь) — gov.pl/web/uw-lodzki',
      en: 'Łódź Voivodeship Office (Łódź) — gov.pl/web/uw-lodzki',
    },
    description: {
      ru: 'Официальная карточка процедуры резидента ЕС и реквизиты оплат Лодзинского воеводства.',
      en: 'Official EU Long-Term Resident procedure page and payment details for Łódź Voivodeship.',
    },
    url: 'https://www.gov.pl/web/uw-lodzki/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    badge: 'Łódzkie',
  },
  {
    id: 'src-puw-bialystok',
    group: 'officialPortals',
    title: {
      ru: 'Podlaski Urząd Wojewódzki (Белосток) — gov.pl/web/uw-podlaski',
      en: 'Podlaskie Voivodeship Office (Białystok) — gov.pl/web/uw-podlaski',
    },
    description: {
      ru: 'Карточка процедуры резидента ЕС, инструкции по MOS и правила оформления pobyt stały для детей.',
      en: 'EU Long-Term Resident procedure page, MOS instructions, and rules for children applying for pobyt stały.',
    },
    url: 'https://www.gov.pl/web/uw-podlaski/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    badge: 'Podlaskie',
  },
  {
    id: 'src-suw-katowice',
    group: 'officialPortals',
    title: {
      ru: 'Śląski Urząd Wojewódzki (Катовице) — WSC Katowice',
      en: 'Silesian Voivodeship Office (Katowice) — WSC Katowice',
    },
    description: {
      ru: 'Отдел по делам иностранцев Силезского воеводства (Катовице, Бельско-Бяла, Ченстохова).',
      en: 'Department of Foreigners Affairs for Silesia (Katowice, Bielsko-Biała, Częstochowa branches).',
    },
    url: 'https://www.katowice.uw.gov.pl/wydzial/wydzial-spraw-cudzoziemcow',
    badge: 'Śląskie',
  },
];

export const usefulResources: AboutResourceItem[] = [
  {
    id: 'res-mos2',
    group: 'usefulServices',
    title: {
      ru: 'MOS 2.0 — Система электронной подачи заявлений',
      en: 'MOS 2.0 — Electronic Application Filing System',
    },
    description: {
      ru: 'Единственный официальный портал для подачи заявления на долгосрочного резидента ЕС с середины 2026 года.',
      en: 'The sole official portal for submitting EU Long-Term Resident applications since mid-2026.',
    },
    url: 'https://wnioskimos.cudzoziemcy.gov.pl/',
    badge: { ru: 'Подача', en: 'Filing' },
  },
  {
    id: 'res-edoreczenia',
    group: 'usefulServices',
    title: {
      ru: 'e-Doręczenia (gov.pl)',
      en: 'e-Doręczenia (gov.pl)',
    },
    description: {
      ru: 'Официальный государственный электронный ящик для отправки писем, доносов, ponaglenie и получения электронных децизий.',
      en: 'Official state electronic mailbox for sending letters, document updates, ponaglenie, and receiving electronic decisions.',
    },
    url: 'https://www.gov.pl/web/e-doreczenia',
    badge: { ru: 'Переписка', en: 'Messaging' },
  },
  {
    id: 'res-profil-zaufany',
    group: 'usefulServices',
    title: {
      ru: 'Подпись документов через Profil Zaufany (gov.pl)',
      en: 'Sign Documents with Profil Zaufany (gov.pl)',
    },
    description: {
      ru: 'Бесплатное подписание PDF/XML заявлений (oświadczenia, письма в уженд) перед загрузкой в MOS 2.0 и e-Doręczenia.',
      en: 'Free electronic signing of PDF/XML statements (oświadczenia and official letters) before uploading to MOS 2.0 or e-Doręczenia.',
    },
    url: 'https://www.gov.pl/web/gov/podpisz-dokument-elektronicznie-wykorzystaj-podpis-zaufany',
    badge: { ru: 'Подпись', en: 'Signature' },
  },
  {
    id: 'res-certyfikatpolski',
    group: 'usefulServices',
    title: {
      ru: 'Państwowa Komisja — Госэкзамен B1 и сертификат без экзамена',
      en: 'State Commission — Polish B1 Exam & Certificate Without Exam',
    },
    description: {
      ru: 'График сессий, список центров сдачи госэкзамена по польскому языку и процедура выдачи сертификата выпускникам польских школ/вузов.',
      en: 'Exam session schedules, accredited exam centers, and the no-exam certificate procedure for graduates of Polish schools and universities.',
    },
    url: 'https://certyfikatpolski.pl/',
    badge: { ru: 'Язык B1', en: 'Polish B1' },
  },
  {
    id: 'res-pue-zus',
    group: 'usefulServices',
    title: {
      ru: 'PUE ZUS (eZUS)',
      en: 'PUE ZUS (eZUS)',
    },
    description: {
      ru: 'Онлайн-заказ справки ZUS US-7, проверка страхования ZUS ZUA/RCA/ZCNA и справки об отсутствии задолженностей (для JDG).',
      en: 'Online requests for ZUS US-7 certificates, ZUS ZUA/RCA/ZCNA insurance checks, and no-arrears certificates (for JDG).',
    },
    url: 'https://www.zus.pl/pue',
    badge: 'ZUS / US-7',
  },
  {
    id: 'res-e-urzad-skarbowy',
    group: 'usefulServices',
    title: {
      ru: 'e-Urząd Skarbowy (podatki.gov.pl)',
      en: 'e-Urząd Skarbowy (podatki.gov.pl)',
    },
    description: {
      ru: 'Скачивание годовых деклараций PIT с UPO и бесплатный онлайн-заказ справки Zaświadczenie o niezaleganiu w podatkach.',
      en: 'Download annual PIT tax returns with UPO receipts and order free tax clearance certificates (Zaświadczenie o niezaleganiu w podatkach).',
    },
    url: 'https://www.podatki.gov.pl/e-urzad-skarbowy/',
    badge: { ru: 'Налоги / PIT', en: 'Taxes / PIT' },
  },
  {
    id: 'res-straz-graniczna',
    group: 'usefulServices',
    title: {
      ru: 'Straż Graniczna (Пограничная служба РП)',
      en: 'Polish Border Guard (Straż Graniczna)',
    },
    description: {
      ru: 'Официальный портал Пограничной службы для запроса справки об истории пересечений внешней границы Польши.',
      en: 'Official Border Guard portal for requesting an official record of your external Polish border crossings.',
    },
    url: 'https://www.strazgraniczna.pl/',
    badge: { ru: 'Выезды', en: 'Travel' },
  },
  {
    id: 'res-ekw',
    group: 'usefulServices',
    title: {
      ru: 'Elektroniczne Księgi Wieczyste (EKW)',
      en: 'Electronic Land & Mortgage Register (EKW)',
    },
    description: {
      ru: 'Просмотр и выписка из электронного земельно-ипотечного реестра (księga wieczysta) для подтверждения права собственности на жильё.',
      en: 'View and obtain extracts from Poland’s electronic land register (księga wieczysta) to verify property ownership.',
    },
    url: 'https://ekw.ms.gov.pl/',
    badge: { ru: 'Жильё', en: 'Housing' },
  },
];
