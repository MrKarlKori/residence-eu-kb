import type { StatsDataset } from '../types/content';

/**
 * Real, strictly anonymized multi-stage statistics computed from 2025–2026
 * community messages via scripts/extract-stats.mjs (2024 pre-reform messages excluded).
 * Contains zero user identifiers, zero message IDs, zero quotes, and zero Telegram links.
 */
export const statsDataset: StatsDataset = {
  "isPocMock": false,
  "periodLabel": {
    "ru": "Реальные данные сообщества: январь 2025 – декабрь 2026",
    "en": "Real Community Data: Jan 2025 – Dec 2026"
  },
  "generatedAt": "2026-12-14",
  "messagesAnalyzed2025_2026": 78739,
  "messages2025": 43042,
  "messages2026": 35697,
  "uniqueUsersWithTimelines": 102,
  "totalStageObservations": 136,
  "voivodeshipsWithDataCount": 10,
  "overallDecisionMedianMonths": 6,
  "toCaseNumberDays": [
    {
      "voivodeship": "mazowieckie",
      "sampleCases": 25,
      "median": 90,
      "min": 12,
      "max": 193,
      "mos2Cases": 11
    },
    {
      "voivodeship": "wielkopolskie",
      "sampleCases": 1,
      "median": 1,
      "min": 1,
      "max": 1
    },
    {
      "voivodeship": "malopolskie",
      "sampleCases": 1,
      "median": 8,
      "min": 8,
      "max": 8,
      "mos2Cases": 1
    },
    {
      "voivodeship": "lodzkie",
      "sampleCases": 1,
      "median": 15,
      "min": 15,
      "max": 15,
      "mos2Cases": 1
    },
    {
      "voivodeship": "dolnoslaskie",
      "sampleCases": 1,
      "median": 29,
      "min": 29,
      "max": 29,
      "mos2Cases": 1
    }
  ],
  "toBiometricsDays": [
    {
      "voivodeship": "mazowieckie",
      "sampleCases": 21,
      "median": 87,
      "min": 14,
      "max": 175,
      "mos2Cases": 2
    },
    {
      "voivodeship": "malopolskie",
      "sampleCases": 6,
      "median": 72,
      "min": 29,
      "max": 151,
      "mos2Cases": 5
    },
    {
      "voivodeship": "dolnoslaskie",
      "sampleCases": 4,
      "median": 142,
      "min": 120,
      "max": 152
    },
    {
      "voivodeship": "wielkopolskie",
      "sampleCases": 3,
      "median": 155,
      "min": 126,
      "max": 157,
      "mos2Cases": 1
    },
    {
      "voivodeship": "podkarpackie",
      "sampleCases": 1,
      "median": 90,
      "min": 90,
      "max": 90
    },
    {
      "voivodeship": "lodzkie",
      "sampleCases": 1,
      "median": 93,
      "min": 93,
      "max": 93,
      "mos2Cases": 1
    },
    {
      "voivodeship": "slaskie",
      "sampleCases": 1,
      "median": 120,
      "min": 120,
      "max": 120
    },
    {
      "voivodeship": "podlaskie",
      "sampleCases": 1,
      "median": 132,
      "min": 132,
      "max": 132
    },
    {
      "voivodeship": "zachodniopomorskie",
      "sampleCases": 1,
      "median": 151,
      "min": 151,
      "max": 151
    },
    {
      "voivodeship": "pomorskie",
      "sampleCases": 1,
      "median": 206,
      "min": 206,
      "max": 206,
      "mos2Cases": 1
    }
  ],
  "toDecisionMonths": [
    {
      "voivodeship": "mazowieckie",
      "sampleCases": 29,
      "median": 8,
      "min": 2.7,
      "max": 27.6
    },
    {
      "voivodeship": "malopolskie",
      "sampleCases": 16,
      "median": 2.8,
      "min": 1.4,
      "max": 14.8,
      "mos2Cases": 4
    },
    {
      "voivodeship": "dolnoslaskie",
      "sampleCases": 4,
      "median": 11.9,
      "min": 7,
      "max": 17.7
    },
    {
      "voivodeship": "lodzkie",
      "sampleCases": 1,
      "median": 4.1,
      "min": 4.1,
      "max": 4.1,
      "mos2Cases": 1
    },
    {
      "voivodeship": "zachodniopomorskie",
      "sampleCases": 1,
      "median": 18,
      "min": 18,
      "max": 18
    },
    {
      "voivodeship": "podkarpackie",
      "sampleCases": 1,
      "median": 23,
      "min": 23,
      "max": 23
    }
  ],
  "decisionToCardDays": [
    {
      "voivodeship": "mazowieckie",
      "sampleCases": 2,
      "median": 24.5,
      "min": 24,
      "max": 25
    },
    {
      "voivodeship": "malopolskie",
      "sampleCases": 2,
      "median": 30.5,
      "min": 22,
      "max": 39
    },
    {
      "voivodeship": "dolnoslaskie",
      "sampleCases": 1,
      "median": 54,
      "min": 54,
      "max": 54
    }
  ],
  "submitToCardMonths": [
    {
      "voivodeship": "mazowieckie",
      "sampleCases": 6,
      "median": 12.7,
      "min": 6.8,
      "max": 19
    },
    {
      "voivodeship": "malopolskie",
      "sampleCases": 2,
      "median": 3.5,
      "min": 3.5,
      "max": 3.5
    },
    {
      "voivodeship": "dolnoslaskie",
      "sampleCases": 2,
      "median": 21.9,
      "min": 19.5,
      "max": 24.3
    }
  ],
  "voivodeshipActivity": [
    {
      "voivodeship": "mazowieckie",
      "mentions": 2379,
      "sharePercent": 42
    },
    {
      "voivodeship": "malopolskie",
      "mentions": 1152,
      "sharePercent": 20
    },
    {
      "voivodeship": "dolnoslaskie",
      "mentions": 753,
      "sharePercent": 13
    },
    {
      "voivodeship": "pomorskie",
      "mentions": 645,
      "sharePercent": 11
    },
    {
      "voivodeship": "wielkopolskie",
      "mentions": 226,
      "sharePercent": 4
    },
    {
      "voivodeship": "podlaskie",
      "mentions": 146,
      "sharePercent": 3
    },
    {
      "voivodeship": "lodzkie",
      "mentions": 143,
      "sharePercent": 3
    },
    {
      "voivodeship": "slaskie",
      "mentions": 110,
      "sharePercent": 2
    },
    {
      "voivodeship": "podkarpackie",
      "mentions": 60,
      "sharePercent": 1
    },
    {
      "voivodeship": "zachodniopomorskie",
      "mentions": 9,
      "sharePercent": 1
    }
  ],
  "topTopics": [
    {
      "id": "topic-urzad",
      "label": {
        "ru": "Уженд, отпечатки, wezwanie, e-Doręczenia, сроки",
        "en": "Urząd, biometrics, wezwanie, e-Doręczenia & timelines"
      },
      "mentions": 7929,
      "sharePercent": 37
    },
    {
      "id": "topic-income",
      "label": {
        "ru": "Доход (1010/823 zł), PIT, ZUS US-7, JDG",
        "en": "Income (1,010 / 823 PLN), PIT, ZUS US-7 & JDG"
      },
      "mentions": 6971,
      "sharePercent": 33
    },
    {
      "id": "topic-mos",
      "label": {
        "ru": "MOS 2.0, поля анкеты, UPO, braki formalne",
        "en": "MOS 2.0, form fields, UPO & formal defects"
      },
      "mentions": 2472,
      "sharePercent": 12
    },
    {
      "id": "topic-stay",
      "label": {
        "ru": "5 лет пребывания, выезды, учёба, COVID-19",
        "en": "5-year stay, absences, studies & COVID-19"
      },
      "mentions": 2219,
      "sharePercent": 10
    },
    {
      "id": "topic-language",
      "label": {
        "ru": "Польский язык B1, экзамен, сертификат",
        "en": "Polish language B1, exam & certificate"
      },
      "mentions": 1070,
      "sharePercent": 5
    },
    {
      "id": "topic-payments",
      "label": {
        "ru": "Оплаты 640 / 100 zł и невозвратность",
        "en": "640 / 100 PLN fees & non-refundability"
      },
      "mentions": 543,
      "sharePercent": 3
    }
  ],
  "monthly2026": [
    {
      "month": "2026-01",
      "label": { "ru": "Янв", "en": "Jan" },
      "messages": 4754
    },
    {
      "month": "2026-02",
      "label": { "ru": "Фев", "en": "Feb" },
      "messages": 2956
    },
    {
      "month": "2026-03",
      "label": { "ru": "Мар", "en": "Mar" },
      "messages": 3196
    },
    {
      "month": "2026-04",
      "label": { "ru": "Апр", "en": "Apr" },
      "messages": 4430
    },
    {
      "month": "2026-05",
      "label": { "ru": "Май", "en": "May" },
      "messages": 3095
    },
    {
      "month": "2026-06",
      "label": { "ru": "Июн", "en": "Jun" },
      "messages": 3120
    },
    {
      "month": "2026-07",
      "label": { "ru": "Июл", "en": "Jul" },
      "messages": 2960
    },
    {
      "month": "2026-08",
      "label": { "ru": "Авг", "en": "Aug" },
      "messages": 2092
    },
    {
      "month": "2026-09",
      "label": { "ru": "Сен", "en": "Sep" },
      "messages": 2029
    },
    {
      "month": "2026-10",
      "label": { "ru": "Окт", "en": "Oct" },
      "messages": 2960
    },
    {
      "month": "2026-11",
      "label": { "ru": "Ноя", "en": "Nov" },
      "messages": 2735
    },
    {
      "month": "2026-12",
      "label": { "ru": "Дек*", "en": "Dec*" },
      "messages": 1370
    }
  ]
};
