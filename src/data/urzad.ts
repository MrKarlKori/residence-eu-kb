import type { UrzadPhase, VoivodeshipNote } from '../types/content';

export const urzadPhases: UrzadPhase[] = [
  {
    id: 'urzad-registration',
    order: 1,
    title: {
      ru: 'Регистрация дела после MOS 2.0, номер дела и привязка к порталу',
      en: 'Case Registration After MOS 2.0, Case Number & Portal Linking',
    },
    summary: {
      ru: 'После отправки в MOS 2.0 уженд регистрирует дело (sygnatura sprawy) и присылает уведомление.',
      en: 'After submission in MOS 2.0, the voivodeship office registers your case (sygnatura sprawy) and notifies you.',
    },
    actions: [
      {
        ru: 'Проверяйте личный кабинет MOS 2.0, e-mail (включая папку «Спам»), ящик e-Doręczenia и локальный портал вашего воеводства (в Варшаве — InPOL, во Вроцлаве — Przybysz).',
        en: 'Monitor your MOS 2.0 dashboard, e-mail (including spam), e-Doręczenia mailbox, and your regional portal (InPOL in Warsaw, Przybysz in Wrocław).',
      },
      {
        ru: 'В Варшаве после подачи через MOS 2.0 приходит письмо от iwsc@mazowieckie.pl с номером дела (WSC...) и 120-дневным кодом привязки дела к аккаунту InPOL (если код долго не приходит, его можно запросить дополнительно).',
        en: 'In Warsaw, watch for an e-mail from iwsc@mazowieckie.pl containing your case number (WSC...) and a 120-day InPOL linking code (if it does not arrive, you can request it separately).',
      },
      {
        ru: 'Не пугайтесь статуса «ZATWIERDZONY Z BRAKAMI FORMALNYMI» — это стандарт до сдачи биометрии.',
        en: 'Do not worry about “ZATWIERDZONY Z BRAKAMI FORMALNYMI” — it is standard until biometrics are completed.',
      },
      {
        ru: 'При переезде немедленно сообщите новый адрес для корреспонденции (Art. 41 KPA) и всегда забирайте заказные письма (awizo) с почты в течение 14 дней.',
        en: 'If you move, immediately report your new correspondence address (Art. 41 KPA) and always collect registered mail (awizo) within 14 days.',
      },
    ],
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MOS 2.0 — Статус электронного дела',
          en: 'MOS 2.0 — Electronic Case Status',
        },
        url: 'https://wnioskimos.cudzoziemcy.gov.pl/',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'MUW — Что делать после подачи заявления',
          en: 'MUW — What to Do After Submitting Your Application',
        },
        url: 'https://migrant.wsc.mazowieckie.pl/pl/komunikaty/zlozyles-wniosek-do-wydzialu-spraw-cudzoziemcow-czekaj-na-e-maila-od-nas-i-regularnie',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-urz-reg-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'Осенью 2026 года присвоение номера дела в Варшаве по MOS 2.0 ускорилось: если поданные в июне ждали номера ~4–5 месяцев, то поданные в сентябре–ноябре получали номера уже через 1–8 недель.',
          en: 'In autumn 2026, case-number assignment in Warsaw via MOS 2.0 sped up noticeably: June filers waited ~4–5 months, whereas September–November filers received numbers in 1–8 weeks.',
        },
      },
      {
        id: 'cn-urz-reg-2',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        summary: {
          ru: 'Перенос открытого дела в другое воеводство (przekazanie akt) — рискованный шаг: сроки пересылки не ограничены, а в новом уженде заявителей нередко ставят в конец очереди и повторно вызывают на сдачу отпечатков, как при новой подаче.',
          en: 'Transferring a pending case to another voivodeship (przekazanie akt) carries high delay risk: transfer times are unregulated, and the new office often places you at the back of the queue and requires new biometrics.',
        },
      },
      {
        id: 'cn-urz-reg-3',
        period: { ru: '2025–2026', en: '2025–2026' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'Внимательный контроль статусов в InPOL (в том числе расширенных технических статусов дела) иногда заранее показывает подготовку проекта отказа — в таких случаях быстрый донос недостающих бумаг спасал дело до подписания отрицательной децизии.',
          en: 'Closely monitoring InPOL statuses (including extended technical statuses) sometimes reveals a draft refusal in advance — promptly submitting missing documents has saved cases before a negative decision was signed.',
        },
      },
    ],
  },
  {
    id: 'urzad-biometrics',
    order: 2,
    title: {
      ru: 'Сдача отпечатков пальцев, сверка оригиналов и Zaświadczenie',
      en: 'Biometrics (Fingerprints), Original Verification & Zaświadczenie',
    },
    summary: {
      ru: 'Личный визит по вызову для биометрии, сверки оригиналов и внесения korekta при необходимости.',
      en: 'In-person appointment for fingerprints, checking original paper documents, and submitting corrections (korekta) if needed.',
    },
    actions: [
      {
        ru: 'Возьмите оригиналы всех бумажных документов, сканы которых загрузили в MOS 2.0: действующий и старые паспорта, сертификат B1, договор аренды/акт, договоры о работе, распечатку UPO и 1–2 бумажных фото на всякий случай.',
        en: 'Bring originals of all paper documents scanned into MOS 2.0: current and old passports, B1 certificate, lease/deed, work contracts, printed UPO, and 1–2 paper photos as backup.',
      },
      {
        ru: 'Возьмите свежие документы за месяцы, прошедшие с момента подачи (актуальный ZUS RCA, справка о текущем доходе, новый PIT, если наступил новый год), а также распечатку анкеты, если нужно внести правки (korekta) от руки с подписью возле каждого пункта.',
        en: 'Bring fresh records covering the months since filing (recent ZUS RCA, current income proof, new annual PIT if applicable), plus a printed copy of the form if you need to submit signed handwritten korekta.',
      },
      {
        ru: 'Если назначенная дата визита попадает на отъезд или болезнь, подавайте письменное ходатайство о переносе даты ДО дня визита (в ряде ужендов, например во Вроцлаве, строго проверяют уважительность причины).',
        en: 'If your appointment conflicts with travel or illness, submit a written rescheduling request BEFORE the appointment date (some offices, such as Wrocław, require a strong documented reason).',
      },
      {
        ru: 'После прохождения биометрии и проверки формальных требований в MOS 2.0 появляется электронное Zaświadczenie о легальном пребывании. Если не хотите печатать адрес на карте — уточните подачу соответствующего заявления на этом визите.',
        en: 'After biometrics and formal checks, MOS 2.0 issues an electronic Zaświadczenie confirming legal stay. If you want a card without a printed address, confirm filing that request during this visit.',
      },
    ],
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'ISAP — Dz.U. 2026 poz. 487 (биометрия и заświadczenie)',
          en: 'ISAP — Dz.U. 2026 poz. 487 (Biometrics & Zaświadczenie)',
        },
        url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000487',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-urz-bio-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'Даже если при подаче в MOS комплект был полным, на отпечатках инспектор нередко выдаёт стандартный список документов (wezwanie) — сверьте по нему, действительно ли всё уже есть в деле, и при необходимости дошлите свежий ZUS RCA / US-7.',
          en: 'Even with a complete MOS upload, inspectors often hand out a standard wezwanie checklist at biometrics — verify what is already in your file and send any fresher ZUS RCA / US-7 if requested.',
        },
      },
      {
        id: 'cn-urz-bio-2',
        period: { ru: 'II–III кв. 2026', en: '2026 Q2–Q3' },
        voivodeship: 'wielkopolskie',
        summary: {
          ru: 'В Познани и части других воеводств при подаче через MOS 2.0 основные оригиналы и подтверждения часто просят принести именно на визит по биометрии, а не пытаться пересылать их заранее по частям.',
          en: 'In Poznań and several other voivodeships, offices expect you to present most originals and supporting proof directly at the biometrics visit rather than mailing piecemeal updates beforehand.',
        },
      },
    ],
  },
  {
    id: 'urzad-wezwanie',
    order: 3,
    title: {
      ru: 'Ответы на Wezwanie, доносы через e-Doręczenia и проверки служб',
      en: 'Wezwanie Replies, e-Doręczenia Updates & Security Checks',
    },
    summary: {
      ru: 'Запросы недостающих/обновлённых документов (обычно 7 или 14 дней) и проверки полиции, SG и ABW.',
      en: 'Document requests (typically 7 or 14 days to respond) and mandatory Police, Border Guard, and ABW background checks.',
    },
    actions: [
      {
        ru: 'Отправляя документы через e-Doręczenia, обязательно подписывайте сопроводительное письмо (pismo przewodnie с номером дела, ФИО и датой рождения) и собственные заявления электронной подписью (Profil Zaufany / podpis kwalifikowany).',
        en: 'When sending documents via e-Doręczenia, always sign your cover letter (pismo przewodnie with case number, full name, and birth date) and personal statements with Profil Zaufany or a qualified e-signature.',
      },
      {
        ru: 'Если не успеваете получить справку в 7/14-дневный срок (например, pismo ogólne в ZUS для расширения US-7 рассматривается 5–7 рабочих дней), ДО истечения срока отправьте wniosek o przedłużenie terminu с подтверждением заказа документа.',
        en: 'If a certificate won’t arrive within 7/14 days (e.g., ZUS pismo ogólne takes 5–7 business days), submit a deadline extension request (wniosek o przedłużenie terminu) with proof of ordering BEFORE the deadline expires.',
      },
      {
        ru: 'Проверки служб (Полиция, Straż Graniczna, ABW): уженд направляет запросы автоматически (ответы занимают 30–60+ дней). Полиция выборочно проводит wywiad środowiskowy — проверяет фактическое проживание по адресу (визит домой или опрос соседей); отсутствие meldunku само по себе не повод для отказа, если вы реально там живёте.',
        en: 'Security checks (Police, Straż Graniczna, ABW): sent automatically by the office (30–60+ days). Police selectively conduct residence checks (wywiad środowiskowy — home visit or asking neighbors); lacking meldunek is not a refusal ground as long as you actually live there.',
      },
      {
        ru: 'При смене работодателя, продлении аренды, замене паспорта или появлении нового годового PIT донесите обновлённые документы проактивно через e-Doręczenia.',
        en: 'Proactively upload updated documents via e-Doręczenia if you change employers, renew your lease, get a new passport, or file a new annual PIT.',
      },
    ],
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'MUW — Инструкция по pismo przewodnie',
          en: 'MUW — Guide to Cover Letters (Pismo Przewodnie)',
        },
        url: 'https://migrant.wsc.mazowieckie.pl/pl/komunikaty/korzystaj-z-pisma-przewodniego-wysylajac-dokumenty-do-wydzialu-spraw-cudzoziemcow',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'MUW — Заведение ящика e-Doręczenia',
          en: 'MUW — Setting Up an e-Doręczenia Mailbox',
        },
        url: 'https://migrant.wsc.mazowieckie.pl/pl/komunikaty/zaloz-konto-do-e-doreczen-niezbedne-do-doreczania-pism-i-komunikacji-z-nami',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-urz-wez-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'dolnoslaskie',
        summary: {
          ru: 'Перед самым вынесением децизии во Вроцлаве и Варшаве часто приходит повторное wezwanie на «свежий срез»: ZUS ZUA/RCA, zaświadczenie o niezaleganiu w podatkach и справку от работодателя с зарплатой нетто — после быстрого доноса решение нередко выходит за 1–2 недели.',
          en: 'Right before issuing a decision, Wrocław and Warsaw frequently send a final “fresh snapshot” wezwanie (ZUS ZUA/RCA, tax clearance, and net salary letter) — replying quickly often brings the decision within 1–2 weeks.',
        },
      },
      {
        id: 'cn-urz-wez-2',
        period: { ru: 'III кв. 2026', en: '2026 Q3' },
        summary: {
          ru: 'Документы, отправленные через e-Doręczenia незадолго до визита, иногда не успевают распечатать и подшить в бумажную папку дела — берите с собой подтверждение отправки (UPO) и распечатку критичных справок (например, ewidencja przychodów для ИП).',
          en: 'Documents sent via e-Doręczenia shortly before an appointment may not yet be printed into your physical folder — bring the UPO confirmation and paper copies of key items (e.g., JDG revenue ledger).',
        },
      },
    ],
  },
  {
    id: 'urzad-delays',
    order: 4,
    title: {
      ru: 'Задержки, Wgląd w akta, Ponaglenie и жалоба в суд (WSA)',
      en: 'Delays, File Inspection (Wgląd w akta), Ponaglenie & Court (WSA)',
    },
    summary: {
      ru: 'Инструменты административного кодекса (KPA), когда дело зависло без движения.',
      en: 'Administrative Code (KPA) remedies when your case stalls with no progress.',
    },
    actions: [
      {
        ru: 'Убедитесь, что все ваши wezwania закрыты, и закажите ознакомление с материалами дела (wgląd w akta, Art. 73 KPA) — там видно, пришли ли ответы служб (opinie SG/ABW/Policja), какую дату очереди сейчас разбирают и не готовится ли отказ.',
        en: 'Confirm all wezwania are resolved and book a case-file inspection (wgląd w akta, Art. 73 KPA) — you can check whether SG/ABW/Police replies arrived, what filing dates are currently being processed, and whether a refusal is being drafted.',
      },
      {
        ru: 'Следующий шаг — вежливое письмо-запрос статуса / ускорения (prośba o przyspieszenie / zapytanie o stan sprawy) на имя инспектора через e-Doręczenia.',
        en: 'Next, send a polite status inquiry / expedition request (prośba o przyspieszenie) to your caseworker via e-Doręczenia.',
      },
      {
        ru: 'Если дело затянулось сверх разумного срока — подаётся бесплатное официальное ponaglenie (Art. 37 KPA, шаблон в разделе «Словарь и шаблоны»), после чего открывается путь к жалобе на бездействие/затягивание (skarga na bezczynność / przewlekłość) в воеводский административный суд (WSA).',
        en: 'If delays exceed reasonable timelines, file a free formal ponaglenie (Art. 37 KPA — template in “Glossary & Templates”), which unlocks a complaint for inaction/excessive delay to the Voivodeship Administrative Court (WSA).',
      },
    ],
    changeNotice: {
      ru: 'По Art. 222d отсчёт законного срока решения начинается после сдачи отпечатков (устранения формальных браков), однако затяжное ожидание самого вызова на биометрию (>6 месяцев) на практике оспаривают как przewlekłość postępowania. Уточняйте актуальность спецнорм (в т.ч. Art. 100d) перед подачей иска в WSA.',
      en: 'Under Art. 222d, the formal decision clock starts after biometrics, yet waiting >6 months just for a biometrics invite is challenged in practice as przewlekłość postępowania. Verify current special-act provisions (incl. Art. 100d) before filing in WSA.',
    },
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: 'SIP LEX — Art. 37 KPA (Ponaglenie)',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-postepowania-administracyjnego-16784712/art-37',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 73 KPA (Wgląd w akta)',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-postepowania-administracyjnego-16784712/art-73',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-urz-delay-1',
        period: { ru: '2025–2026', en: '2025–2026' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'В Варшаве после запроса wgląd w akta через InPOL сотрудники нередко сами перезванивают по телефону и назначают просмотр папки на ближайшую неделю — заодно можно узнать реальную дату очереди, которую сейчас разбирает отдел, и «расшевелить» папку.',
          en: 'In Warsaw, requesting wgląd w akta via InPOL frequently results in a phone call scheduling file inspection within a week — letting you see the department’s actual queue date and often nudging the file forward.',
        },
      },
      {
        id: 'cn-urz-delay-2',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        summary: {
          ru: 'Ponaglenie легко подать самостоятельно и бесплатно — платные «ускорители» используют тот же инструмент. По опыту 2026 года, после жалобы на przewlekłość в WSA при ожидании отпечатков >6 мес. суд обязывает уженд взять отпечатки за 14 дней или вынести децизию в 30–60 дней (часто уженд ускоряется ещё до суда).',
          en: 'You can file ponaglenie yourself for free — paid “expediters” use the same tool. In 2026, WSA przewlekłość complaints after >6 months without biometrics often yield court orders for biometrics within 14 days or a decision within 30–60 days (and offices often act before the hearing).',
        },
      },
    ],
  },
  {
    id: 'urzad-post-decision',
    order: 5,
    isPostDecision: true,
    title: {
      ru: 'После децизии: 100 zł, Zrzeczenie, получение карты, банки и статус',
      en: 'Post-Decision: 100 PLN, Zrzeczenie, Card Pickup, Banks & Keeping Status',
    },
    summary: {
      ru: 'Ускорение печати пластика, получение карты, обновление данных в банках/учреждениях, оформление детей и лимиты выездов.',
      en: 'Speeding up card printing, picking up the plastic card, updating banks/employers, children’s permits, and absence limits.',
    },
    actions: [
      {
        ru: 'Оплатите 100 zł за выпуск пластиковой карты (50 zł — льготная ставка) на счёт Urząd Wojewódzki (официальные ссылки — в разделе «Подготовка и оплаты») и отправьте подтверждение оплаты в дело.',
        en: 'Pay 100 PLN for the plastic card (50 PLN reduced rate) to the Urząd Wojewódzki account (official links in “Preparations & Payments”) and submit the receipt to your case.',
      },
      {
        ru: 'Чтобы не ждать 14 дней до вступления децизии в силу (prawomocność) перед запуском печати пластика, можно подать Zrzeczenie się prawa do odwołania (Art. 127a KPA — шаблон есть в разделе «Словарь и шаблоны»).',
        en: 'To avoid waiting 14 days for the decision to become final (prawomocność) before card production starts, you can submit a waiver of appeal (Zrzeczenie się prawa do odwołania, Art. 127a KPA — template in “Glossary & Templates”).',
      },
      {
        ru: 'На выдачу пластика возьмите паспорт и действующую старую карту (её обычно аннулируют/забирают). Сразу на месте сверьте все данные на карте: ФИО, PESEL, дата рождения, отметка «rezydent długoterminowy UE», наличие/отсутствие адреса.',
        en: 'Bring your passport and current old residence card (usually surrendered/cancelled) to pickup. Immediately inspect every printed field: name, PESEL, birth date, “rezydent długoterminowy UE”, and address.',
      },
      {
        ru: 'После получения карты сразу обновите документ в банках (иначе банковские приложения начнут показывать предупреждения о блокировке) и у работодателя; при наличии детей проверьте право на pobyt stały (Art. 195 ust. 1 pkt 1 lit. a–b).',
        en: 'Immediately update your document in Polish banks (to avoid app lock warnings) and with your employer; if you have children, check their eligibility for pobyt stały (Art. 195 ust. 1 pkt 1 lit. a–b).',
      },
      {
        ru: 'Статус резидента ЕС бессрочен (пластик меняется раз в 5 лет без повторной проверки дохода и B1), но не покидайте ЕС более чем на 12 месяцев подряд (24 мес. после Blue Card) и Польшу более чем на 6 лет.',
        en: 'EU Resident status is indefinite (plastic card renewed every 5 years with no re-check of income or B1), but do not leave the EU for >12 consecutive months (24 mo. after Blue Card) or Poland for >6 years.',
      },
    ],
    verifiedAt: '2026-12-14',
    officialSources: [
      {
        label: {
          ru: 'SIP LEX — Art. 215 (условия сохранения статуса)',
          en: 'SIP LEX — Art. 215 (Keeping Resident Status)',
        },
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-215',
        verifiedAt: '2026-12-14',
      },
      {
        label: 'SIP LEX — Art. 127a KPA (Zrzeczenie się odwołania)',
        url: 'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-postepowania-administracyjnego-16784712/art-127a',
        verifiedAt: '2026-12-14',
      },
      {
        label: {
          ru: 'DUW — Производство карт побыту после децизии',
          en: 'DUW — Residence Card Production After Decision',
        },
        url: 'https://przybysz.duw.pl/aktualnosci/aktualnosc/news/produkcja-kart-pobytu-po-wydaniu-decyzji/',
        verifiedAt: '2026-12-14',
      },
    ],
    communityNotes: [
      {
        id: 'cn-urz-post-1',
        period: { ru: 'IV кв. 2026', en: '2026 Q4' },
        voivodeship: 'mazowieckie',
        summary: {
          ru: 'В Варшаве после позитивной децизии письмо о готовности карты приходит иногда уже через 4–7 дней, но ближайшая дата записи на выдачу пластика может быть через 3–4 недели — бронируйте слот сразу после уведомления.',
          en: 'In Warsaw, the card-ready notice can arrive just 4–7 days after a positive decision, but pickup slots are often booked 3–4 weeks out — reserve a slot immediately.',
        },
      },
      {
        id: 'cn-urz-post-2',
        period: { ru: '2026', en: '2026' },
        voivodeship: 'pomorskie',
        summary: {
          ru: 'Если вы получили электронную децизию (стандарт для Гданьска и всё чаще в Варшаве), на последней странице вместо «мокрой» печати будет таблица с данными цифровой подписи — это полноценный оригинал; сохраняйте также исходный электронный файл из e-Doręczenia.',
          en: 'If you receive an electronic decision (standard in Gdańsk and increasingly Warsaw), the final page shows a digital-signature verification table instead of a wet stamp — it is fully valid; also archive the original e-Doręczenia file.',
        },
      },
    ],
  },
];

export const voivodeshipNotes: VoivodeshipNote[] = [
  {
    id: 'mazowieckie',
    portalName: 'InPOL (Mazowiecki Urząd Wojewódzki)',
    portalUrl: 'https://inpol.mazowieckie.pl/',
    secondaryPortal: {
      label: 'migrant.wsc.mazowieckie.pl',
      url: 'https://migrant.wsc.mazowieckie.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    },
    paymentPageUrl: 'https://migrant.wsc.mazowieckie.pl/pl/wskazowki/oplaty',
    stampDutyAccountHint: {
      ru: '640 zł — Centrum Obsługi Podatnika m.st. Warszawy; 100 zł — Mazowiecki Urząd Wojewódzki.',
      en: '640 PLN — Centrum Obsługi Podatnika m.st. Warszawy; 100 PLN — Mazowiecki Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 6, max: 16 },
    practicalTips: [
      {
        ru: 'После подачи в MOS 2.0 ждите письмо от iwsc@mazowieckie.pl с номером дела WSC и 120-дневным кодом привязки к InPOL.',
        en: 'After filing in MOS 2.0, watch for an email from iwsc@mazowieckie.pl with your WSC case number and 120-day InPOL linking code.',
      },
      {
        ru: 'Запрос wgląd w akta через InPOL работает эффективно: инспекторы часто перезванивают по телефону и назначают просмотр папки на ближайшую неделю.',
        en: 'Requesting wgląd w akta via InPOL works well: staff often call by phone to schedule inspection within the same week.',
      },
      {
        ru: 'Децизии в 2026 году всё чаще приходят электронно в ящик e-Doręczenia быстрее бумажной почты.',
        en: 'In 2026, decisions increasingly arrive electronically via e-Doręczenia faster than postal mail.',
      },
      {
        ru: 'Запись на выдачу карты и визиты открывается через e-uslugi.mazowieckie.pl — сама карта нередко готова за неделю, а слоты на выдачу расписаны на 3–4 недели вперёд.',
        en: 'Card pickup appointments are booked via e-uslugi.mazowieckie.pl — cards are often ready within a week, while slots book 3–4 weeks ahead.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'malopolskie',
    portalName: 'InfoOPT (Małopolski Urząd Wojewódzki)',
    portalUrl: 'https://infoopt.pl/rezydent-dlugoterminowy-ue/',
    paymentPageUrl: 'https://infoopt.pl/oplaty/',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miasta Krakowa; 100 zł — Małopolski Urząd Wojewódzki (оба счёта на infoopt.pl/oplaty/).',
      en: '640 PLN — Urząd Miasta Krakowa; 100 PLN — Małopolski Urząd Wojewódzki (both accounts on infoopt.pl/oplaty/).',
    },
    typicalWaitRange: { min: 3, max: 7 },
    practicalTips: [
      {
        ru: 'Один из самых быстрых и предсказуемых ужендов в 2026 году: дела по MOS 2.0 нередко получали децизию за 3–5,5 месяцев.',
        en: 'One of the fastest and most predictable offices in 2026: MOS 2.0 cases frequently reached decisions in 3–5.5 months.',
      },
      {
        ru: 'Внимательно проверяют таблицу выездов за 5 лет и подпись именно владельца квартиры в договоре аренды (при подписании агентом/представителем прикладывайте номер księgi wieczystej и доверенность).',
        en: 'Inspectors carefully check your 5-year travel table and whether the lease was signed by the legal owner (include księga wieczysta number and proxy authorization if signed by an agent).',
      },
      {
        ru: 'При полном пакете часто обходятся без дополнительных wezwań; изготовление пластика после децизии занимает ~1–2 месяца.',
        en: 'Complete bundles often pass without extra wezwania; plastic card production takes ~1–2 months after the decision.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'dolnoslaskie',
    portalName: 'Przybysz (Dolnośląski Urząd Wojewódzki)',
    portalUrl: 'https://przybysz.duw.pl/cudzoziemcy-pobyt/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue/',
    secondaryPortal: {
      label: {
        ru: 'pio-przybysz.duw.pl (статус дела)',
        en: 'pio-przybysz.duw.pl (case status)',
      },
      url: 'https://pio-przybysz.duw.pl/',
    },
    paymentPageUrl: 'https://przybysz.duw.pl/cudzoziemcy-pobyt/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue/',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miejski Wrocławia; 100 zł — Dolnośląski Urząd Wojewódzki.',
      en: '640 PLN — Urząd Miejski Wrocławia; 100 PLN — Dolnośląski Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 8, max: 18 },
    practicalTips: [
      {
        ru: 'Один из самых загруженных ужендов: закладывайте запас времени и проверяйте статусы в MOS 2.0 и pio-przybysz.duw.pl (в 2026 г. Przybysz интегрируют с данными MOS).',
        en: 'One of the busiest offices: plan extra buffer time and check both MOS 2.0 and pio-przybysz.duw.pl (Przybysz is integrating MOS data in 2026).',
      },
      {
        ru: 'Перед вынесением децизии часто приходит повторное wezwanie на свежие ZUS ZUA/RCA, niezaleganie из US и справку о зарплате нетто.',
        en: 'Before issuing a decision, DUW often sends a final wezwanie for fresh ZUS ZUA/RCA, US tax clearance, and a net salary letter.',
      },
      {
        ru: 'Заświadczenie в MOS 2.0 появляется вместе с вызовом на отпечатки (~за 1–1,5 мес. до визита). К переносу назначенной даты отпечатков в DUW относятся строго — без уважительной причины (например, болезни) перенести сложно.',
        en: 'The MOS 2.0 Zaświadczenie appears alongside the biometrics invite (~1–1.5 mo. ahead). DUW is strict about rescheduling biometrics without a documented reason such as illness.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'pomorskie',
    portalName: 'WSC Gdańsk (Pomorski Urząd Wojewódzki)',
    portalUrl: 'https://wsc.gdansk.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    paymentPageUrl: 'https://wsc.gdansk.uw.gov.pl/pl/wskazowki/oplaty',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miejski w Gdańsku (или Слупск для делегатуры); 100 zł — Pomorski Urząd Wojewódzki.',
      en: '640 PLN — Urząd Miejski w Gdańsku (or Słupsk for the branch office); 100 PLN — Pomorski Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 6, max: 12 },
    practicalTips: [
      {
        ru: 'Номер дела после подачи в MOS 2.0 иногда приходит по SMS уже через 2–3 недели, однако вызов на отпечатки в Гданьске в 2026 году может занимать 6–8+ месяцев.',
        en: 'A case number can arrive by SMS in 2–3 weeks after MOS 2.0 filing, but waiting for biometrics in Gdańsk in 2026 can take 6–8+ months.',
      },
      {
        ru: 'Гданьск стандартно выдаёт электронные децизии: в конце документа вместо «мокрой» печати идёт отдельный лист с таблицей цифровой подписи — это норма.',
        en: 'Gdańsk routinely issues electronic decisions with a digital-signature verification table on the final page instead of a wet stamp — this is completely normal.',
      },
      {
        ru: 'Даже после смены статуса в MOS на «zatwierdzony» проверяйте и почту, и ящик e-Doręczenia, чтобы не пропустить уведомления.',
        en: 'Even after your MOS status turns “zatwierdzony”, monitor both e-mail and e-Doręczenia so you do not miss notices.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'wielkopolskie',
    portalName: 'Migrant Poznań (Wielkopolski Urząd Wojewódzki)',
    portalUrl: 'https://migrant.poznan.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    secondaryPortal: {
      label: {
        ru: 'Гид по подсчёту 5 лет (RU)',
        en: '5-Year Stay Counting Guide',
      },
      url: 'https://migrant.poznan.uw.gov.pl/ru/wskazowki/proverte-kakim-obrazom-vashe-prebyvanie-v-polshe-budet-vklyucheno-v-5-letniy-period',
    },
    paymentPageUrl: 'https://migrant.poznan.uw.gov.pl/pl/procedury/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miasta Poznania; 100 zł — Wielkopolski Urząd Wojewódzki.',
      en: '640 PLN — Urząd Miasta Poznania; 100 PLN — Wielkopolski Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 6, max: 12 },
    practicalTips: [
      {
        ru: 'Познань корректно работает с e-Doręczenia; письмо со ссылкой на календарь отпечатков приходит через ~1,5–2 мес., но ближайшие слоты могут быть ещё через 2–3 мес. (в делегатурах воеводства на отпечатки часто приглашают быстрее).',
        en: 'Poznań handles e-Doręczenia smoothly; the biometrics calendar link arrives in ~1.5–2 mo., with slots 2–3 mo. ahead (regional delegatury often call faster).',
      },
      {
        ru: 'В 2026 году фиксировались строгие проверки личного дохода заявителя (не только дохода супруга) — при подаче на семейном доходе готовьте сильное обоснование.',
        en: 'In 2026, strict scrutiny of personal income (not only spouse income) was reported — prepare thorough documentation when relying on household income.',
      },
      {
        ru: 'Вопреки периодическим слухам в сети, отдельную справку о несудимости (KRK) для резидента ЕС в Познани не требуют.',
        en: 'Despite online rumors, Poznań does NOT require a separate criminal-record certificate (KRK) for EU Long-Term Resident.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'lodzkie',
    portalName: 'ŁUW Łódź (Łódzki Urząd Wojewódzki)',
    portalUrl: 'https://www.gov.pl/web/uw-lodzki/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    paymentPageUrl: 'https://www.gov.pl/web/uw-lodzki/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miasta Łodzi; 100 zł — Łódzki Urząd Wojewódzki.',
      en: '640 PLN — Urząd Miasta Łodzi; 100 PLN — Łódzki Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 4, max: 8 },
    practicalTips: [
      {
        ru: 'В 2026 году в Лодзи выделили отдельную команду из 12 инспекторов под дела MOS 2.0 — благодаря этому дела с полным пакетом (ZUS US-7, доходы, таблица выездов) доходят до позитивной децизии примерно за 3–4 месяца!',
        en: 'In 2026, Łódź assigned a dedicated 12-inspector team to MOS 2.0 cases — complete bundles (ZUS US-7, income proof, travel table) have reached positive decisions in ~3–4 months!',
      },
      {
        ru: 'О вызове на отпечатки инспекторы нередко дополнительно звонят по телефону — держите номер из MOS активным.',
        en: 'Caseworkers often call by phone to schedule biometrics — keep the phone number listed in MOS active.',
      },
      {
        ru: 'Имейте в виду: перед децизией в Лодзи часто проходит реальная проверка проживания полицией (wywiad środowiskowy).',
        en: 'Expect a real police residence check (wywiad środowiskowy) before the decision in Łódź.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'podlaskie',
    portalName: 'PUW Białystok (Podlaski Urząd Wojewódzki)',
    portalUrl: 'https://www.gov.pl/web/uw-podlaski/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    secondaryPortal: {
      label: {
        ru: 'Информация о MOS (PUW)',
        en: 'MOS Information (PUW)',
      },
      url: 'https://www.gov.pl/web/uw-podlaski/informacja-na-temat-systemu-teleinformatycznego-mos---portalu-do-skladania-wnioskow-o-udzielenie-zezwolenia-na-pobyt-w-polsce-w-formie-elektronicznej',
    },
    paymentPageUrl: 'https://www.gov.pl/web/uw-podlaski/zezwolenie-na-pobyt-rezydenta-dlugoterminowego-ue',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miejski w Białymstoku; 100 zł — Podlaski Urząd Wojewódzki.',
      en: '640 PLN — Urząd Miejski w Białymstoku; 100 PLN — Podlaski Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 10, max: 18 },
    practicalTips: [
      {
        ru: 'По реальным отчётам 2026 года, в Белостоке очень длинная очередь на вызов на отпечатки (до 12–13+ месяцев, и активное рассмотрение начинается только после биометрии) — закладывайте запас легальности или параллельную КЧП.',
        en: 'Real 2026 reports show very long biometrics queues in Białystok (up to 12–13+ months before active review starts) — plan legal stay buffer or a parallel TRC.',
      },
      {
        ru: 'Официальная карточка услуги на gov.pl/web/uw-podlaski содержит актуальный перечень документов и оба расчётных счёта; при длительном застое заявители прибегают к ponaglenie / WSA.',
        en: 'The official gov.pl/web/uw-podlaski service card lists current documents and both accounts; applicants facing long stalls use ponaglenie / WSA.',
      },
      {
        ru: 'На портале также есть отдельная карточка по оформлению pobyt stały для детей после получения родителями резидента ЕС.',
        en: 'The portal also publishes a dedicated guide for children applying for pobyt stały once a parent obtains EU Resident status.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
  {
    id: 'slaskie',
    portalName: 'ŚUW Katowice (Śląski Urząd Wojewódzki)',
    portalUrl: 'https://www.katowice.uw.gov.pl/wydzial/wydzial-spraw-cudzoziemcow',
    paymentPageUrl: 'https://www.katowice.uw.gov.pl/wydzial/wydzial-spraw-cudzoziemcow',
    stampDutyAccountHint: {
      ru: '640 zł — Urząd Miasta Katowice (либо Бельско-Бяла / Ченстохова по отделению); 100 zł — Śląski Urząd Wojewódzki.',
      en: '640 PLN — Urząd Miasta Katowice (or Bielsko-Biała / Częstochowa by branch); 100 PLN — Śląski Urząd Wojewódzki.',
    },
    typicalWaitRange: { min: 6, max: 14 },
    practicalTips: [
      {
        ru: 'Проверяйте, к какому отделению (Катовице, Бельско-Бяла, Ченстохова) относится ваш адрес проживания — от этого зависит и счёт для 640 zł.',
        en: 'Verify which branch (Katowice, Bielsko-Biała, or Częstochowa) covers your address — it determines the 640 PLN city account.',
      },
      {
        ru: 'По до-мосовским делам в Силезии фиксировались длинные «хвосты» ожидания; инспекторы регулярно проверяют непрерывность уплаты взносов ZUS за последние месяцы перед решением.',
        en: 'Older pre-MOS cases in Silesia have long backlogs; caseworkers routinely check continuous ZUS contributions right before issuing a decision.',
      },
    ],
    verifiedAt: '2026-12-14',
  },
];
