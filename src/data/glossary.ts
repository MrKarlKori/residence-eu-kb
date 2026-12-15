import type { DocumentTemplate, GlossaryTerm } from '../types/content';

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'term-mos',
    polishTerm: 'MOS 2.0 (Moduł Obsługi Spraw)',
    translation: {
      ru: 'Государственный портал электронной подачи дел иностранцев',
      en: 'State Electronic Portal for Foreigners’ Applications',
    },
    explanation: {
      ru: 'Официальная система подачи заявлений (wnioskimos.cudzoziemcy.gov.pl), обязательная с 2026 года (Dz.U. 2026 poz. 487) для получения статуса долгосрочного резидента ЕС.',
      en: 'The official online filing system (wnioskimos.cudzoziemcy.gov.pl), mandatory since 2026 (Dz.U. 2026 poz. 487) for EU Long-Term Resident permit applications.',
    },
  },
  {
    id: 'term-upo',
    polishTerm: 'UPO (Urzędowe Poświadczenie Odbioru)',
    translation: {
      ru: 'Официальное электронное подтверждение получения документа',
      en: 'Official Electronic Receipt of Submission',
    },
    explanation: {
      ru: 'Электронный файл (PDF/XML), фиксирующий точную дату и время подачи заявления в MOS 2.0, декларации PIT либо письма через e-Doręczenia / ePUAP.',
      en: 'An electronic file (PDF/XML) certifying the exact date and timestamp of filing in MOS 2.0, submitting a PIT return, or sending a letter via e-Doręczenia / ePUAP.',
    },
  },
  {
    id: 'term-zaswiadczenie',
    polishTerm: 'Zaświadczenie (MOS 2.0)',
    translation: {
      ru: 'Электронное подтверждение легального пребывания во время дела',
      en: 'Electronic Certificate of Legal Stay During Processing',
    },
    explanation: {
      ru: 'Документ, который формируется в системе MOS 2.0 после проверки формальных требований / вызова на биометрию и фактически заменяет прежний штамп в паспорте.',
      en: 'An electronic certificate issued in MOS 2.0 after formal checks / biometrics that effectively replaces the traditional passport stamp.',
    },
  },
  {
    id: 'term-braki',
    polishTerm: 'Braki formalne / Zatwierdzony z brakami formalnymi',
    translation: {
      ru: 'Формальные пробелы (стандартный статус до отпечатков в MOS 2.0)',
      en: 'Formal Defects (Standard Pre-Biometrics Status in MOS 2.0)',
    },
    explanation: {
      ru: 'Статус, означающий, что для полного формального принятия дела не хватает обязательных формальностей — прежде всего личной явки на сдачу отпечатков пальцев и сверку паспорта.',
      en: 'A status indicating mandatory formalities remain open — primarily appearing in person to give fingerprints and present original documents.',
    },
  },
  {
    id: 'term-korekta',
    polishTerm: 'Korekta wniosku',
    translation: {
      ru: 'Исправление неточностей в уже поданном заявлении',
      en: 'Correction of an Already Submitted Application',
    },
    explanation: {
      ru: 'Письменное уточнение или правка, вносимая при личном визите на биометрию либо через донос, если в отправленном через MOS заявлении нашлась мелкая опечатка.',
      en: 'A written clarification or handwritten signed correction submitted at biometrics (or via e-Doręczenia) to fix minor typos in an already submitted MOS form.',
    },
  },
  {
    id: 'term-us7',
    polishTerm: 'ZUS US-7',
    translation: {
      ru: 'Справка ZUS о периодах страхования и уплаченных взносах',
      en: 'ZUS Certificate of Insurance Periods & Contributions',
    },
    explanation: {
      ru: 'Заказывается бесплатно онлайн через PUE ZUS (Ubezpieczony → Usługi → Wniosek US-7). Подтверждает историю страхования и взносов за 3 года и часто избавляет от лишнего wezwania.',
      en: 'Ordered free online via PUE ZUS (Ubezpieczony → Usługi → Wniosek US-7). Confirms your 3-year insurance and contribution history and often avoids an extra wezwanie.',
    },
  },
  {
    id: 'term-wezwanie',
    polishTerm: 'Wezwanie',
    translation: {
      ru: 'Официальный вызов или запрос недостающих документов',
      en: 'Official Summons or Request for Missing Documents',
    },
    explanation: {
      ru: 'Письмо из уженда с требованием явиться на биометрию или донести документы в указанный срок (обычно 7 или 14 дней). Пропуск срока грозит оставлением дела без рассмотрения.',
      en: 'An official letter requiring you to attend biometrics or submit missing/updated documents within a fixed deadline (usually 7 or 14 days). Missing the deadline risks closing the case.',
    },
  },
  {
    id: 'term-ponaglenie',
    polishTerm: 'Ponaglenie (Art. 37 KPA) · Przewlekłość / Bezczynność',
    translation: {
      ru: 'Требование ускорить дело при бездействии или затягивании',
      en: 'Formal Reminder / Complaint Against Inaction or Excessive Delay',
    },
    explanation: {
      ru: 'Официальный инструмент административного кодекса: подаётся в вышестоящий орган (Szef UDSC) через воеводу, когда уженд бездействует либо чрезмерно затягивает дело (например, >6 мес. без вызова на отпечатки).',
      en: 'An Administrative Code remedy filed to the higher authority (Head of UDSC) via the voivode when an office is inactive or excessively delays a case (e.g., >6 mo. without biometrics).',
    },
  },
  {
    id: 'term-tytul-prawny',
    polishTerm: 'Tytuł prawny do zajmowanego lokalu',
    translation: {
      ru: 'Правовое основание на пользование жильём',
      en: 'Legal Title to Occupied Housing',
    },
    explanation: {
      ru: 'Договор аренды (umowa najmu), акт собственности (akt notarialny) или договор безвозмездного пользования (umowa użyczenia от близких родственников). Один meldunek таким документом не является.',
      en: 'A lease agreement (umowa najmu), ownership deed (akt notarialny), or lending agreement (umowa użyczenia from close relatives). Meldunek alone is NOT a legal housing title.',
    },
  },
  {
    id: 'term-niezaleganie',
    polishTerm: 'Zaświadczenie o niezaleganiu w podatkach / składkach',
    translation: {
      ru: 'Справка об отсутствии долгов перед налоговой (US) или ZUS',
      en: 'Tax or ZUS No-Arrears Clearance Certificate',
    },
    explanation: {
      ru: 'Подтверждает отсутствие налоговых или страховых задолженностей. Заказывается бесплатно онлайн через e-Urząd Skarbowy и PUE ZUS.',
      en: 'Certifies you have no overdue taxes or social security contributions. Ordered free online via e-Urząd Skarbowy and PUE ZUS.',
    },
  },
  {
    id: 'term-umiejscowienie',
    polishTerm: 'Umiejscowienie (transkrypcja aktu stanu cywilnego)',
    translation: {
      ru: 'Перенос иностранного акта брака/рождения в польский реестр USC',
      en: 'Transcription of a Foreign Civil Record into the Polish USC Registry',
    },
    explanation: {
      ru: 'Оформление польского образца свидетельства о браке или рождении на основании иностранного оригинала. Упрощает семейные дела, оформление детей на pobyt stały и подачу на гражданство.',
      en: 'Issuing a Polish-format birth or marriage certificate based on a foreign original. Simplifies family applications, children’s pobyt stały, and Polish citizenship.',
    },
  },
  {
    id: 'term-sdz2',
    polishTerm: 'SD-Z2',
    translation: {
      ru: 'Налоговое уведомление о дарении/ренте в нулевой группе родства',
      en: 'Tax Notification Form for Close-Relative Gifts / Annuities',
    },
    explanation: {
      ru: 'Формуляр в Urząd Skarbowy. В 2026 году при использовании договора ренты (umowa renty) в подтверждении дохода уженды на практике требуют подтверждение его регистрации через SD-Z2.',
      en: 'A Polish tax office form. In 2026, when using an annuity contract (umowa renty) to prove income, offices in practice ask for proof it was registered via SD-Z2.',
    },
  },
  {
    id: 'term-decyzja',
    polishTerm: 'Decyzja',
    translation: {
      ru: 'Официальное административное решение по делу',
      en: 'Official Administrative Decision',
    },
    explanation: {
      ru: 'Итоговый документ воеводы о предоставлении (либо отказе в предоставлении) статуса долгосрочного резидента ЕС. После позитивной децизии оплачивается 100 zł за выпуск пластиковой карты.',
      en: 'The voivode’s formal ruling granting (or refusing) EU Long-Term Resident status. After a positive decision, you pay 100 PLN for plastic card issuance.',
    },
  },
  {
    id: 'term-edoreczenia',
    polishTerm: 'e-Doręczenia',
    translation: {
      ru: 'Официальная система электронной заказной корреспонденции',
      en: 'Official Electronic Registered Mail System',
    },
    explanation: {
      ru: 'Государственный электронный аналог заказного письма. При отправке документов через e-Doręczenia обязательно подписывайте заявления Profil Zaufany (обычный скан ручной подписи не заменяет электронную подпись).',
      en: 'Poland’s state electronic equivalent of registered postal mail. Always sign statements with Profil Zaufany when sending via e-Doręczenia (a scanned wet signature is not a valid e-signature).',
    },
  },
];

export const documentTemplates: DocumentTemplate[] = [
  // --- 1. FILING, FAMILY & TRAVEL ---
  {
    id: 'tpl-travel-approx-statement',
    category: 'filing',
    title: {
      ru: 'Oświadczenie o podróżach — пояснение о приблизительных датах выездов (без штампов)',
      en: 'Oświadczenie o podróżach — Statement on Approximate Foreign Travel Dates (No Stamps)',
    },
    purpose: {
      ru: 'Прикладывается к анкете в MOS 2.0 вместе с таблицей поездок, когда у вас есть карты побыту и Straż Graniczna не ставила штампы в паспорт.',
      en: 'Attach in MOS 2.0 alongside your travel table when Straż Graniczna did not stamp your passport due to holding residence cards or Schengen travel.',
    },
    usageNote: {
      ru: 'Подпишите Profil Zaufany перед загрузкой в MOS 2.0 (либо принесите бумажный оригинал с ручной подписью на отпечатки).',
      en: 'Sign with Profil Zaufany before uploading to MOS 2.0 (or bring a wet-signed paper original to biometrics).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Numer paszportu: [Numer paszportu]
PESEL: [PESEL]

OŚWIADCZENIE DOTYCZĄCE POBYTÓW POZA GRANICAMI RZECZYPOSPOLITEJ POLSKIEJ

Oświadczam, że podane we wniosku o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE oraz w poniższym zestawieniu daty wyjazdów poza terytorium RP są datami ustalonymi według najlepszej posiadanej przeze mnie wiedzy (m.in. na podstawie biletów lotniczych i rezerwacji).

Straż Graniczna podczas odprawy granicznej co do zasady nie zamieszcza stempli kontroli granicznej w paszportach osób posiadających karty pobytu, a przejazdy w ramach strefy Schengen nie podlegają kontroli granicznej.

W okresie ostatnich 5 lat moje pobyty poza granicami RP obejmowały następujące okresy:
1. [DD.MM.RRRR] – [DD.MM.RRRR] — [kraj], cel: [np. turystyka / wizyta rodzinna] ([X] dni)
2. [DD.MM.RRRR] – [DD.MM.RRRR] — [kraj], cel: [np. delegacja służbowa] ([X] dni)

Łączny czas pobytów poza granicami RP w badanym okresie nie przekroczył 10 miesięcy, a żaden pojedynczy wyjazd nie trwał dłużej niż 6 miesięcy.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-straz-graniczna-request',
    category: 'filing',
    title: {
      ru: 'Запрос в Straż Graniczna о списке пересечений границы за 5 лет',
      en: 'Request to Straż Graniczna for 5-Year Border-Crossing History',
    },
    purpose: {
      ru: 'Отправляется через ePUAP / e-Doręczenia в Komenda Główna Straży Granicznej (или местный oddział SG), чтобы восстановить точные даты пересечений внешней границы.',
      en: 'Send via ePUAP / e-Doręczenia to the Polish Border Guard Headquarters (or regional branch) to retrieve exact external border-crossing dates.',
    },
    usageNote: {
      ru: 'В базе SG фиксируются пересечения ВНЕШНЕЙ границы Шенгена (не внутренние перелёты по ЕС). Обычно ответ приходит за 2–4 недели.',
      en: 'SG records cover EXTERNAL Schengen border crossings only (not intra-EU trips). Replies typically arrive in 2–4 weeks.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data i miejsce urodzenia: [DD.MM.RRRR, miasto]
Obywatelstwo: [Obywatelstwo]
PESEL: [PESEL]
Numery paszportów (obecny i poprzednie): [Numer 1, Numer 2]
Adres do korespondencji: [Ulica, numer, kod pocztowy, miasto]

Do:
Komendant Główny Straży Granicznej
(lub właściwy Oddział Straży Granicznej)

WNIOSEK O UDOSTĘPNIENIE DANYCH DOTYCZĄCYCH PRZEKROCZEŃ GRANICY RP

Zwracam się z uprzejmą prośbą o udostępnienie informacji (zestawienia dat) dotyczących wszystkich moich przekroczeń granicy Rzeczypospolitej Polskiej w okresie od [DD.MM.RRRR] do [DD.MM.RRRR].

Informacje te są mi niezbędne w celu prawidłowego wypełnienia wniosku o udzielenie zezwolenia na pobyt rezydenta długoterminowego Unii Europejskiej. Ze względu na posiadanie kart pobytu nie zawsze otrzymywałem/am stemple kontroli granicznej w paszporcie.

Proszę o przesłanie odpowiedzi na mój adres do e-Doręczeń / skrzynkę ePUAP (lub adres korespondencyjny).

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-family-support',
    category: 'filing',
    title: {
      ru: 'Oświadczenie o utrzymaniu członka rodziny (заявление о содержании семьи / иждивенцах)',
      en: 'Oświadczenie o utrzymaniu rodziny — Statement on Dependent Family Members',
    },
    purpose: {
      ru: 'Подтверждает, кого из членов семьи вы содержите (или что не имеете иждивенцев / супруг работает самостоятельно).',
      en: 'Declares which family members you financially support (or confirms you have no dependents / your spouse is self-supporting).',
    },
    usageNote: {
      ru: 'Вписывайте в иждивенцы только тех, кто реально зависит от вашего дохода (+823 zł нетто/мес. на каждого). Работающего супруга с собственным доходом указывать как иждивенца не нужно.',
      en: 'List only people genuinely relying on your income (+823 PLN net/mo. each). Do not list a working, self-supporting spouse as a dependent.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
PESEL: [PESEL]
Adres zamieszkania: [Ulica, numer, kod pocztowy, miasto]

OŚWIADCZENIE O LICZBIE OSÓB POZOSTAJĄCYCH NA UTRZYMANIU

Świadomy/a odpowiedzialności karnej za złożenie fałszywego oświadczenia, oświadczam, że:

[Wariant A — brak osób na utrzymaniu:]
Na terenie Rzeczypospolitej Polskiej nie posiadam żadnych członków rodziny pozostających na moim utrzymaniu (mój małżonek/moja małżonka posiada własne źródło dochodu).

[Wariant B — członkowie rodziny na utrzymaniu:]
Na moim utrzymaniu pozostają następujące osoby (łącznie [X] os.):
1. [Imię i nazwisko], ur. [DD.MM.RRRR] — [syn / córka / żona / mąż]
2. [Imię i nazwisko], ur. [DD.MM.RRRR] — [stopień pokrewieństwa]

Oświadczam, że posiadane przeze mnie źródło stabilnego i regularnego dochodu w pełni wystarcza na pokrycie kosztów utrzymania mojego oraz wyżej wymienionych członków rodziny.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-no-employment-statement',
    category: 'filing',
    title: {
      ru: 'Oświadczenie o braku zatrudnienia (подтверждение периода на содержании супруга)',
      en: 'Oświadczenie o braku zatrudnienia — Statement of Non-Employment (Supported by Spouse)',
    },
    purpose: {
      ru: 'Используется при подаче неработающего супруга (или для закрытия периода декрета/учёбы без собственного трудового договора) на основании совместного дохода семьи.',
      en: 'Used when a non-working spouse applies (or to explain a maternity/study period without employment) based on shared household income.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
PESEL: [PESEL]

OŚWIADCZENIE O BRAKU ZATRUDNIENIA

Ja, niżej podpisany/a, oświadczam, że w okresie od [DD.MM.RRRR] do [DD.MM.RRRR] nie wykonywałem/am pracy zarobkowej na terytorium Rzeczypospolitej Polskiej.

W tym czasie pozostawałem/am na utrzymaniu mojego małżonka / mojej małżonki — [Imię i nazwisko małżonka, PESEL], z którym/którą prowadzę wspólne gospodarstwo domowe (oraz rozliczam się wspólnie z podatku dochodowego PIT — jeśli dotyczy).

Oświadczam, że powyższe informacje są zgodne z prawdą.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },

  // --- 2. UPDATES & SUBMISSIONS ---
  {
    id: 'tpl-wezwanie-reply',
    category: 'updates',
    title: {
      ru: 'Pismo przewodnie — сопроводительное письмо к доносу / ответу на wezwanie',
      en: 'Pismo przewodnie — Cover Letter for Wezwanie Reply or Document Update',
    },
    purpose: {
      ru: 'Используйте при отправке недостающих или обновлённых документов (по запросу инспектора либо проактивно).',
      en: 'Use whenever sending missing or updated documents (in response to a wezwanie or proactively).',
    },
    usageNote: {
      ru: 'При отправке через e-Doręczenia обязательно подпишите файл через Profil Zaufany (скан ручной подписи не заменяет электронную подпись).',
      en: 'When sending via e-Doręczenia, always sign the file with Profil Zaufany (a scanned handwritten signature is not an e-signature).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Adres do korespondencji: [Ulica, numer, kod pocztowy, miasto]
Sygnatura sprawy: [Numer sprawy z urzędu]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

PISMO PRZEWODNIE — UZUPEŁNIENIE DOKUMENTÓW

W nawiązaniu do toczącego się postępowania o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE (sygnatura sprawy: [numer]) [oraz wezwania z dnia DD.MM.RRRR], w załączeniu przesyłam następujące dokumenty:

1. [np. Zaświadczenie ZUS US-7 za okres ostatnich 3 lat]
2. [np. Zaświadczenie o niezaleganiu w podatkach z Urzędu Skarbowego z dnia ...]
3. [np. Raport ZUS RCA za miesiąc ... oraz zaświadczenie o aktualnych zarobkach netto]

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-extend-deadline',
    category: 'updates',
    title: {
      ru: 'Wniosek o przedłużenie terminu — просьба продлить срок ответа на wezwanie',
      en: 'Wniosek o przedłużenie terminu — Request to Extend a Wezwanie Deadline',
    },
    purpose: {
      ru: 'Отправьте ДО истечения 7/14-дневного срока, если нужную справку (US/ZUS/паспорт/B1) не успевают выдать вовремя.',
      en: 'Send BEFORE your 7/14-day deadline expires if a required certificate (US/ZUS/passport/B1) will not arrive in time.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Sygnatura sprawy: [Numer sprawy]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

WNIOSEK O PRZEDŁUŻENIE TERMINU

W związku z otrzymanym wezwaniem z dnia [DD.MM.RRRR] uprzejmie proszę o przedłużenie terminu na dostarczenie [nazwa dokumentu] o dodatkowe [14 / 30] dni, tj. do dnia [DD.MM.RRRR].

Wniosek o wydanie wymaganego dokumentu został już złożony w odpowiednim urzędzie (potwierdzenie w załączeniu), jednak czas oczekiwania na jego wydanie jest ode mnie niezależny.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-address-change',
    category: 'updates',
    title: {
      ru: 'Zawiadomienie o zmianie adresu — уведомление о смене адреса проживания / корреспонденции',
      en: 'Zawiadomienie o zmianie adresu — Notification of Address Change (Art. 41 KPA)',
    },
    purpose: {
      ru: 'Обязательно отправьте при переезде, чтобы важные письма (awizo) не ушли на старый адрес.',
      en: 'Mandatory when moving so registered letters (awizo) are not delivered to your old address.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Sygnatura sprawy: [Numer sprawy]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

ZAWIADOMIENIE O ZMIANIE ADRESU DO KORESPONDENCJI

Na podstawie art. 41 § 1 Kodeksu postępowania administracyjnego informuję o zmianie mojego adresu zamieszkania oraz adresu do doręczeń w sprawie o sygnaturze [numer].

Nowy adres do korespondencji:
[Ulica, numer domu/mieszkania]
[Kod pocztowy, miejscowość]

W załączeniu przesyłam kopię nowej umowy najmu lokalu mieszkalnego (tytuł prawny do lokalu).

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-parallel-trc-notice',
    category: 'updates',
    title: {
      ru: 'Уведомление о параллельной подаче на ВНЖ (równoległy pobyt czasowy)',
      en: 'Notice of Parallel Temporary Residence Application (Równoległy Pobyt Czasowy)',
    },
    purpose: {
      ru: 'Пригодится, если ваша текущая карта заканчивается во время ожидания резидента ЕС и вы подали параллельное дело на ВНЖ (или получили по нему новую карту).',
      en: 'Useful if your current card expires while waiting for EU Resident and you filed a parallel TRC application (or received a new card).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Sygnatura sprawy (rezydent UE): [Numer sprawy]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

INFORMACJA O ZŁOŻENIU RÓWNOLEGŁEGO WNIOSKU O POBYT CZASOWY

W związku z prowadzonym postępowaniem w sprawie udzielenia mi zezwolenia na pobyt rezydenta długoterminowego UE (sygnatura: [numer]), informuję, że z uwagi na upływ ważności dotychczasowej karty pobytu złożyłem/am również wniosek o udzielenie kolejnego zezwolenia na pobyt czasowy (sygnatura / numer MOS: [numer]).

Postępowanie w sprawie pobytu czasowego jest obecnie w toku (decyzja nie została jeszcze wydana). W załączeniu przesyłam potwierdzenie złożenia wniosku (UPO).

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-pelnomocnictwo',
    category: 'updates',
    title: {
      ru: 'Pełnomocnictwo — доверенность на представление интересов в уженде',
      en: 'Pełnomocnictwo — Power of Attorney for Representation at Urząd',
    },
    purpose: {
      ru: 'Позволяет доверенному лицу (супругу, родственнику или представителю) знакомиться с делом, доносить документы и получать корреспонденцию.',
      en: 'Authorizes a proxy (spouse, relative, or representative) to inspect your file, submit documents, and receive correspondence.',
    },
    usageNote: {
      ru: 'Оплата 17 zł за доверенность НЕ требуется, если доверенным лицом является супруг/супруга, родитель, ребёнок, брат или сестра (освобождение по закону).',
      en: 'The 17 PLN stamp duty is NOT required when your proxy is a spouse, parent, child, or sibling (statutory family exemption).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

PEŁNOMOCNICTWO

Ja, niżej podpisany/a:
Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
PESEL / Numer paszportu: [PESEL / Paszport]
Adres zamieszkania: [Adres]

udzielam pełnomocnictwa:
Imię i nazwisko pełnomocnika: [Imię i nazwisko]
PESEL / Numer dokumentu tożsamości: [Numer]
Adres do doręczeń pełnomocnika: [Adres]
Stopień pokrewieństwa (jeśli dotyczy): [np. małżonek / brak]

do reprezentowania mnie przed Wojewodą [nazwa województwa] oraz Szefem Urzędu do Spraw Cudzoziemców w postępowaniu o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE (sygnatura sprawy: [numer lub «nowe postępowanie»]), w szczególności do składania pism i wyjaśnień, wglądu w akta sprawy oraz odbioru korespondencji.

[Podpis mocodawcy]`,
  },

  // --- 3. DELAYS & CASE CONTROL ---
  {
    id: 'tpl-status-inquiry',
    category: 'delays',
    title: {
      ru: 'Zapytanie o stan sprawy / Prośba o przyspieszenie — мягкий запрос статуса и ускорения',
      en: 'Zapytanie o stan sprawy / Prośba o przyspieszenie — Polite Status & Expedition Request',
    },
    purpose: {
      ru: 'Первый вежливый шаг до официального ponaglenie, если все документы и отпечатки сданы, а дело долго без движения.',
      en: 'First polite step before filing a formal ponaglenie when all documents and fingerprints are in, yet your case has stalled.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Sygnatura sprawy: [Numer sprawy]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

ZAPYTANIE O STAN SPRAWY I PROŚBA O PRZYSPIESZENIE POSTĘPOWANIA

Uprzejmie proszę o informację na temat aktualnego etapu rozpatrywania mojego wniosku o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE złożonego dnia [DD.MM.RRRR] (sygnatura sprawy: [numer]).

Wszystkie wymagane dokumenty oraz odciski linii papilarnych zostały już dostarczone do akt sprawy. Z uwagi na przedłużający się czas oczekiwania, zwracam się z uprzejmą prośbą o przyspieszenie wydania decyzji w niniejszej sprawie.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-wglad-w-akta',
    category: 'delays',
    title: {
      ru: 'Wniosek o wgląd w akta sprawy (Art. 73 KPA) — запрос ознакомления с делом',
      en: 'Wniosek o wgląd w akta sprawy (Art. 73 KPA) — Request to Inspect Case File',
    },
    purpose: {
      ru: 'Позволяет записаться на просмотр вашей папки в уженде (сделать фото всех документов и проверить, пришли ли ответы от служб и чего не хватает).',
      en: 'Lets you book an appointment to review your physical case folder (photograph documents, verify SG/ABW/Police replies, and spot missing items).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Sygnatura sprawy: [Numer sprawy]
Telefon / e-mail: [Kontakt]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

WNIOSEK O UMOŻLIWIENIE WGLĄDU W AKTA SPRAWY

Na podstawie art. 73 § 1 Kodeksu postępowania administracyjnego zwracam się z uprzejmą prośbą o wyznaczenie terminu w celu umożliwienia mi wglądu w akta postępowania prowadzonego pod sygnaturą [numer] (zezwolenie na pobyt rezydenta długoterminowego UE) oraz sporządzenia notatek i fotokopii dokumentów.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-ponaglenie',
    category: 'delays',
    title: {
      ru: 'Ponaglenie (Art. 37 KPA) — официальное требование ускорить дело',
      en: 'Ponaglenie (Art. 37 KPA) — Formal Legal Reminder to Expedite Case',
    },
    purpose: {
      ru: 'Подаётся в Szef Urzędu do Spraw Cudzoziemców ЧЕРЕЗ вашего воеводу при бездействии (bezczynność) или чрезмерном затягивании (przewlekłość, например >6 мес. без отпечатков).',
      en: 'Addressed to the Head of UDSC THROUGH your voivode in cases of inaction (bezczynność) or excessive delay (przewlekłość, e.g., >6 mo. without biometrics).',
    },
    usageNote: {
      ru: 'Подавать ponaglenie имеет смысл, только если с вашей стороны закрыты все wezwania. После ponaglenie при сохранении бездействия открывается путь к жалобе в WSA.',
      en: 'Only file ponaglenie after closing all open wezwania on your side. If delays continue afterward, you can escalate to the administrative court (WSA).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Adres do korespondencji: [Adres]
Sygnatura sprawy: [Numer sprawy]

Do:
Szef Urzędu do Spraw Cudzoziemców
ul. Taborowa 33, 02-699 Warszawa

za pośrednictwem:
Wojewody [nazwa województwa]
Wydział Spraw Cudzoziemców

PONAGLENIE
(na podstawie art. 37 § 1 i § 2 Kodeksu postępowania administracyjnego)

Niniejszym wnoszę ponaglenie na [bezczynność / przewlekłe prowadzenie postępowania] przez Wojewodę [nazwa województwa] w sprawie o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE (sygnatura sprawy: [numer]).

UZASADNIENIE

W dniu [DD.MM.RRRR] złożyłem/am wniosek o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE wraz z kompletem dokumentów. [W dniu DD.MM.RRRR złożyłem/am odciski linii papilarnych / Do dnia dzisiejszego — mimo upływu ponad X miesięcy — nie zostałem/am wezwany/a do uzupełnienia braków ani złożenia odcisków].

Dotychczasowy czas trwania postępowania znacznie przekracza terminy przewidziane w ustawie i narusza zasadę szybkości postępowania (art. 12 KPA). Wnoszę o stwierdzenie [bezczynności / przewlekłości] oraz zobowiązanie organu I instancji do niezwłocznego załatwienia sprawy.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-zaswiadczenie-request',
    category: 'delays',
    title: {
      ru: 'Wniosek o wydanie zaświadczenia — запрос справки о том, что дело в процессе',
      en: 'Wniosek o wydanie zaświadczenia — Request for Certificate of Pending Case',
    },
    purpose: {
      ru: 'Удобно отправить через e-Doręczenia, если банк, работодатель или учреждение просит подтверждение ведущегося дела (помимо UPO / MOS 2.0).',
      en: 'Send via e-Doręczenia when a bank, employer, or institution asks for official confirmation of your pending case (beyond UPO / MOS 2.0).',
    },
    usageNote: {
      ru: 'За выдачу справки (zaświadczenie) в ряде случаев может взиматься гербовый сбор 17 zł на счёт Urząd Miasta — проверьте на странице вашего воеводства.',
      en: 'Issuing a zaświadczenie may require a 17 PLN stamp duty paid to Urząd Miasta — check your voivodeship’s fee page.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Numer paszportu / PESEL: [Numer]
Sygnatura sprawy: [Numer sprawy]
Adres do korespondencji / e-Doręczeń: [Adres]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

WNIOSEK O WYDANIE ZAŚWIADCZENIA O TOCZĄCYM SIĘ POSTĘPOWANIU

Na podstawie art. 217 § 1 i § 2 Kodeksu postępowania administracyjnego zwracam się z prośbą o wydanie zaświadczenia potwierdzającego, że przed Wojewodą [nazwa województwa] toczy się postępowanie w mojej sprawie o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE (sygnatura: [numer], data złożenia wniosku: [DD.MM.RRRR]).

Zaświadczenie jest mi niezbędne do przedstawienia [np. pracodawcy / w banku / w innej instytucji] w celu potwierdzenia mojego interesu prawnego.

[W załączeniu przesyłam potwierdzenie uiszczenia opłaty skarbowej w wysokości 17 zł — jeśli dotyczy.]

Z poważaniem,
[Podpis / podpis zaufany]`,
  },

  // --- 4. POST-DECISION, USC & APPEAL ---
  {
    id: 'tpl-no-address-on-card',
    category: 'postDecisionAndUsc',
    title: {
      ru: 'Заявление с просьбой НЕ печатать адрес на пластиковой карте побыту',
      en: 'Request NOT to Print Address on the Plastic Residence Card',
    },
    purpose: {
      ru: 'Подаётся на отпечатках или доносом до печати пластика, чтобы будущий переезд не требовал замены карты (уточняйте практику вашего воеводства).',
      en: 'Submit at biometrics or before card printing so moving apartments later does not force a card replacement (subject to regional practice).',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Sygnatura sprawy: [Numer sprawy]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

OŚWIADCZENIE / WNIOSEK O WYDANIE KARTY POBYTU BEZ ADRESU ZAMELDOWANIA

W związku z toczącym się postępowaniem o udzielenie zezwolenia na pobyt rezydenta długoterminowego UE (sygnatura sprawy: [numer]), uprzejmie proszę o wydanie karty pobytu bez zamieszczania na niej adresu zameldowania (nie posiadam zameldowania na okres dłuższy niż 2 miesiące / wnoszę o niezamieszczanie adresu na dokumencie).

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-zrzeczenie-odwolania',
    category: 'postDecisionAndUsc',
    title: {
      ru: 'Zrzeczenie się prawa do odwołania (Art. 127a KPA) — ускорение вступления позитивной децизии в силу',
      en: 'Zrzeczenie się prawa do odwołania (Art. 127a KPA) — Waiver of Appeal to Speed Up Card Printing',
    },
    purpose: {
      ru: 'Подаётся ПОСЛЕ получения ПОЗИТИВНОЙ децизии: избавляет от 14-дневного ожидания окончательности решения и ускоряет заказ пластиковой карты.',
      en: 'File AFTER receiving a POSITIVE decision to make it final immediately instead of waiting 14 days, speeding up plastic card production.',
    },
    usageNote: {
      ru: 'Отправляйте ТОЛЬКО если вы полностью согласны с позитивной децизией и проверили в ней все личные данные без ошибок! После подачи это заявление нельзя отозвать.',
      en: 'Submit ONLY if you fully agree with the positive decision and verified every personal detail has zero typos! Once filed, a waiver cannot be revoked.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Sygnatura sprawy: [Numer sprawy]

Do:
Wojewoda [nazwa województwa]
Wydział Spraw Cudzoziemców

OŚWIADCZENIE O ZRZECZENIU SIĘ PRAWA DO WNIESIENIA ODWOŁANIA

Działając na podstawie art. 127a § 1 Kodeksu postępowania administracyjnego, oświadczam, że zrzekam się prawa do wniesienia odwołania od pozytywnej decyzji Wojewody [nazwa województwa] nr [numer decyzji] z dnia [DD.MM.RRRR] w sprawie udzielenia mi zezwolenia na pobyt rezydenta długoterminowego UE.

Jednocześnie w załączeniu przesyłam potwierdzenie uiszczenia opłaty za wydanie karty pobytu (100 zł) i proszę o niezwłoczne zlecenie personalizacji karty pobytu.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-return-original-usc',
    category: 'postDecisionAndUsc',
    title: {
      ru: 'Wniosek o zwrot oryginału СОР/СОБ после умейсцовения (Art. 26 ust. 2 PASC)',
      en: 'Wniosek o zwrot oryginału (Art. 26 ust. 2 PASC) — Return of Original Civil Record After USC Transcription',
    },
    purpose: {
      ru: 'Заявление в польский ЗАГС (Urząd Stanu Cywilnego) о возврате иностранного оригинала свидетельства о рождении/браке после транскрипции (umiejscowienie).',
      en: 'Request to the Polish Civil Registry Office (USC) to return your original foreign birth/marriage certificate after transcription (umiejscowienie).',
    },
    usageNote: {
      ru: 'Очень востребованный в сообществе шаблон для случаев, когда получение дубликата документа в стране происхождения невозможно или небезопасно.',
      en: 'Widely used when obtaining a duplicate civil certificate in your country of origin is impossible or unsafe.',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
PESEL: [PESEL]
Adres do korespondencji: [Adres]

Do:
Kierownik Urzędu Stanu Cywilnego w [miasto]

WNIOSEK O ZWROT ORYGINAŁU ZAGRANICZNEGO DOKUMENTU STANU CYWILNEGO

Na podstawie art. 26 ust. 2 ustawy z dnia 28 listopada 2014 r. Prawo o aktach stanu cywilnego zwracam się z uprzejmą prośbą o zwrot oryginału mojego zagranicznego [aktu urodzenia / aktu małżeństwa] złożonego w postępowaniu o transkrypcję (umiejscowienie) zagranicznego aktu stanu cywilnego.

UZASADNIENIE

Przedłożony dokument jest jedynym egzemplarzem wydanym przez organy mojego kraju pochodzenia. Obecnie nie mam fizycznej ani bezpiecznej możliwości uzyskania jego ponownego odpisu lub duplikatu (ani udzielenia skutecznego pełnomocnictwa na terenie kraju pochodzenia).

Proszę o sporządzenie i pozostawienie w aktach urzędu uwierzytelnionej kopii dokumentu oraz zwrot oryginału.

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
  {
    id: 'tpl-odwolanie-skeleton',
    category: 'postDecisionAndUsc',
    title: {
      ru: 'Odwołanie od decyzji (Art. 127 KPA) — базовый каркас апелляции на отказ',
      en: 'Odwołanie od decyzji (Art. 127 KPA) — Basic Skeleton for Appealing a Refusal',
    },
    purpose: {
      ru: 'Стартовая структура апелляции в Szef UDSC (подаётся через воеводу в строгий срок 14 дней со дня получения негативной децизии).',
      en: 'Starter appeal structure addressed to the Head of UDSC (filed through the voivode within the strict 14-day deadline from receiving a refusal).',
    },
    usageNote: {
      ru: 'ВАЖНО: это только формальный каркас. Апелляция на отказ требует точной правовой аргументации под причины конкретно вашего отказа — настоятельно рекомендуем согласовать финальный текст с миграционным юристом и НЕ пропустить 14-дневный срок!',
      en: 'IMPORTANT: this is only a formal skeleton. Appealing a refusal requires tailored legal arguments addressing your specific refusal grounds — strongly consult an immigration lawyer and do NOT miss the 14-day deadline!',
    },
    verifiedAt: '2026-12-14',
    polishBody: `Miejscowość, dnia [DD.MM.RRRR]

Imię i nazwisko: [Twoje imię i nazwisko]
Data urodzenia: [DD.MM.RRRR]
Adres do korespondencji: [Adres]
Sygnatura sprawy: [Numer sprawy]

Do:
Szef Urzędu do Spraw Cudzoziemców
ul. Taborowa 33, 02-699 Warszawa

za pośrednictwem:
Wojewody [nazwa województwa]
Wydział Spraw Cudzoziemców

ODWOŁANIE OD DECYZJI
(na podstawie art. 127 § 1 i art. 129 § 1–2 Kodeksu postępowania administracyjnego)

Wnoszę odwołanie od decyzji Wojewody [nazwa województwa] nr [numer decyzji] z dnia [DD.MM.RRRR] (doręczonej mi w dniu [DD.MM.RRRR]) o odmowie udzielenia zezwolenia na pobyt rezydenta długoterminowego UE i zaskarżam ją w całości.

Wnoszę o:
1. Uchylenie zaskarżonej decyzji w całości i udzielenie mi zezwolenia na pobyt rezydenta długoterminowego UE,
ewentualnie o uchylenie decyzji i przekazanie sprawy do ponownego rozpatrzenia przez organ I instancji.

UZASADNIENIE

[Opisz konkretnie, dlaczego stanowisko organu I instancji jest błędne — np. błędne obliczenie 5-letniego okresu pobytu lub przerw, pominięcie złożonych dokumentów dochodowych, uzupełnienie brakującego dokumentu w załączeniu itp. Zalecana konsultacja z prawnikiem.]

Załączniki:
1. [Nowe lub pominięte dokumenty potwierdzające spełnienie wymogów art. 211]

Z poważaniem,
[Podpis / podpis zaufany]`,
  },
];
