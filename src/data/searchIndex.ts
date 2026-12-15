import { faqItems } from './faq';
import { documentTemplates, glossaryTerms } from './glossary';
import { eligibilityCriteria, lawArticles } from './laws';
import { mosQuestionableFields, mosStatusLifecycle, mosSteps, mosTechSpecs } from './mos';
import { paymentGuides, prepTopics } from './preparations';
import { urzadPhases, voivodeshipNotes } from './urzad';
import { getAllLocalizedValues } from '../i18n';
import ruCommon from '../i18n/locales/ru/common.json';
import enCommon from '../i18n/locales/en/common.json';
import type { SearchIndexItem } from '../types/content';

export const searchIndex: SearchIndexItem[] = [
  {
    id: 'laws-criteria-summary',
    section: 'laws',
    route: '/laws?id=laws-criteria',
    title: {
      ru: 'Все критерии получения карты долгосрочного резидента ЕС (2025–2026)',
      en: 'All EU Long-Term Resident Eligibility Criteria (2025–2026)',
    },
    snippet: {
      ru: '5 лет непрерывного пребывания, лимиты выездов (6/10 мес.), стабильный доход (1010/823 zł), страховка, язык B1, право на жильё и подача в MOS 2.0.',
      en: '5 years continuous stay, absence limits (6/10 mo.), stable income (1,010/823 PLN), health insurance, Polish B1, housing title, and MOS 2.0 filing.',
    },
    keywords: [
      'критерии',
      'условия',
      'требования',
      'criteria',
      'eligibility',
      'requirements',
      '5 лет',
      '5 years',
      '1010',
      '823',
      'b1',
      ...eligibilityCriteria.map(
        (c) =>
          `${c.articleRef} ${getAllLocalizedValues(c.title)} ${getAllLocalizedValues(c.details)}`,
      ),
    ]
      .join(' ')
      .toLowerCase(),
  },
  ...lawArticles.map((law): SearchIndexItem => ({
    id: `law-${law.id}`,
    section: 'laws',
    route: `/laws?id=${law.id}`,
    title: law.title,
    snippet: law.humanExplanation,
    keywords: [
      law.articleCode,
      law.polishOriginalText,
      getAllLocalizedValues(law.title),
      getAllLocalizedValues(law.officialSummary),
      getAllLocalizedValues(law.humanExplanation),
      law.changeNotice ? getAllLocalizedValues(law.changeNotice) : '',
      law.tags.join(' '),
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...prepTopics.map((topic): SearchIndexItem => ({
    id: `prep-${topic.id}`,
    section: 'preparations',
    route: `/preparations?id=${topic.id}`,
    title: topic.title,
    snippet: topic.subtitle,
    keywords: [
      getAllLocalizedValues(topic.title),
      getAllLocalizedValues(topic.subtitle),
      topic.keyRules.map(getAllLocalizedValues).join(' '),
      topic.watchOut ? getAllLocalizedValues(topic.watchOut) : '',
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...paymentGuides.map((pay): SearchIndexItem => {
    const amountRu = typeof pay.amountLabel === 'string' ? pay.amountLabel : pay.amountLabel.ru;
    const amountEn =
      typeof pay.amountLabel === 'string'
        ? pay.amountLabel
        : (pay.amountLabel.en ?? pay.amountLabel.ru);
    return {
      id: `pay-${pay.id}`,
      section: 'preparations',
      route: `/preparations?id=prep-payments`,
      title: {
        ru: `${amountRu} — ${pay.title.ru}`,
        en: `${amountEn} — ${pay.title.en ?? pay.title.ru}`,
      },
      snippet: pay.whenToPay,
      keywords: [
        'оплаты',
        'оплата',
        'payments',
        'fees',
        'fee',
        'oplaty',
        'opłata',
        'skarbowa',
        'перевод',
        'transfer',
        amountRu,
        amountEn,
        getAllLocalizedValues(pay.title),
        getAllLocalizedValues(pay.whenToPay),
        getAllLocalizedValues(pay.recipientType),
        pay.transferTitleExample,
      ]
        .join(' ')
        .toLowerCase(),
    };
  }),
  ...mosSteps.map((step): SearchIndexItem => ({
    id: `mos-${step.id}`,
    section: 'mos',
    route: `/mos?id=${step.id}`,
    title: step.title,
    snippet: step.summary,
    keywords: [
      'mos',
      'mos 2.0',
      'upo',
      'profil zaufany',
      getAllLocalizedValues(step.title),
      getAllLocalizedValues(step.summary),
      step.details.map(getAllLocalizedValues).join(' '),
      step.commonPitfall ? getAllLocalizedValues(step.commonPitfall) : '',
    ]
      .join(' ')
      .toLowerCase(),
  })),
  {
    id: 'mos-quick-ref-specs',
    section: 'mos',
    route: '/mos?tab=steps&id=mos-quick-ref',
    title: {
      ru: 'MOS 2.0 — Статусы (Przesłany, Braki, Zaświadczenie) и фото 684×883 px',
      en: 'MOS 2.0 — Statuses (Przesłany, Braki, Zaświadczenie) & 684×883 px Photo',
    },
    snippet: {
      ru: 'Неочевидные техтребования MOS 2.0: фото ровно 684×883 px до 2,5 MB, отсутствие Załącznik nr 1 для резидента, subkonto dziecka и жизненный цикл статусов.',
      en: 'Non-obvious MOS 2.0 rules: exact 684×883 px JPG photo under 2.5 MB, no employer Załącznik nr 1 for EU Resident, child subkonto, and status progression.',
    },
    keywords: [
      'mos',
      'mos 2.0',
      '684',
      '883',
      'фото',
      'photo',
      'статус',
      'status',
      'przesłany',
      'zatwierdzony',
      'braki formalne',
      'zaświadczenie',
      'subkonto',
      'załącznik nr 1',
      ...mosStatusLifecycle.map((s) => `${s.statusPl} ${getAllLocalizedValues(s.meaning)}`),
      ...mosTechSpecs.map(
        (s) =>
          `${getAllLocalizedValues(s.label)} ${getAllLocalizedValues(s.value)} ${getAllLocalizedValues(s.gotcha)}`,
      ),
    ]
      .join(' ')
      .toLowerCase(),
  },
  ...mosQuestionableFields.map((field): SearchIndexItem => ({
    id: `mos-field-${field.id}`,
    section: 'mos',
    route: `/mos?tab=fields&id=${field.id}`,
    title: {
      ru: `${field.fieldLabelPl} — ${field.title.ru}`,
      en: `${field.fieldLabelPl} — ${field.title.en ?? field.title.ru}`,
    },
    snippet: field.whatToWrite,
    keywords: [
      'mos',
      'wniosek',
      'анкета',
      'поле',
      field.fieldLabelPl,
      getAllLocalizedValues(field.title),
      getAllLocalizedValues(field.whatToWrite),
      field.watchOut ? getAllLocalizedValues(field.watchOut) : '',
      field.communityTip ? getAllLocalizedValues(field.communityTip) : '',
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...urzadPhases.map((phase): SearchIndexItem => ({
    id: `urzad-${phase.id}`,
    section: 'urzad',
    route: `/urzad?id=${phase.id}`,
    title: phase.title,
    snippet: phase.summary,
    keywords: [
      'urzad',
      'уженд',
      getAllLocalizedValues(phase.title),
      getAllLocalizedValues(phase.summary),
      phase.actions.map(getAllLocalizedValues).join(' '),
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...voivodeshipNotes.map((region): SearchIndexItem => {
    const ruName = ruCommon.labels.voivodeships[region.id];
    const enName = enCommon.labels.voivodeships[region.id];
    return {
      id: `voiv-${region.id}`,
      section: 'urzad',
      route: `/urzad?voivodeship=${region.id}&id=urzad-voivodeships`,
      title: { ru: ruName, en: enName },
      snippet: region.stampDutyAccountHint,
      keywords: [
        region.id,
        ruName,
        enName,
        region.portalName,
        getAllLocalizedValues(region.stampDutyAccountHint),
        region.practicalTips.map(getAllLocalizedValues).join(' '),
      ]
        .join(' ')
        .toLowerCase(),
    };
  }),
  ...faqItems.map((item): SearchIndexItem => ({
    id: `faq-${item.id}`,
    section: 'faq',
    route: `/faq?id=${item.id}`,
    title: item.question,
    snippet: item.answer,
    keywords: [
      item.id,
      item.category,
      item.isCornerCase ? 'corner case редкий кейс нестандартный' : '',
      getAllLocalizedValues(item.question),
      getAllLocalizedValues(item.answer),
      item.communityNotes.map((n) => getAllLocalizedValues(n.summary)).join(' '),
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...glossaryTerms.map((term): SearchIndexItem => ({
    id: `gloss-${term.id}`,
    section: 'glossary',
    route: `/glossary?tab=glossary&id=${term.id}`,
    title: {
      ru: `${term.polishTerm} — ${term.translation.ru}`,
      en: `${term.polishTerm} — ${term.translation.en ?? term.translation.ru}`,
    },
    snippet: term.explanation,
    keywords: [
      term.polishTerm,
      getAllLocalizedValues(term.translation),
      getAllLocalizedValues(term.explanation),
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...documentTemplates.map((tpl): SearchIndexItem => ({
    id: `tpl-${tpl.id}`,
    section: 'glossary',
    route: `/glossary?tab=templates&id=${tpl.id}`,
    title: tpl.title,
    snippet: tpl.purpose,
    keywords: [
      'шаблон',
      'wzor',
      'wzory',
      tpl.category,
      getAllLocalizedValues(tpl.title),
      getAllLocalizedValues(tpl.purpose),
      tpl.usageNote ? getAllLocalizedValues(tpl.usageNote) : '',
      tpl.polishBody,
    ]
      .join(' ')
      .toLowerCase(),
  })),
];

export interface SearchQueryResult {
  items: SearchIndexItem[];
  totalCount: number;
}

export function querySearchIndex(query: string, limit = 8): SearchQueryResult {
  const normalized = query.trim().toLowerCase();
  if (normalized.length < 2) return { items: [], totalCount: 0 };
  const terms = normalized.split(/\s+/).filter(Boolean);
  const matched = searchIndex.filter((item) => terms.every((t) => item.keywords.includes(t)));
  return {
    items: matched.slice(0, limit),
    totalCount: matched.length,
  };
}
