import { describe, expect, it } from 'vitest';
import { aboutSources, COMMUNITY_CHAT_URL, usefulResources } from '../data/about';
import { faqItems } from '../data/faq';
import { documentTemplates, glossaryTerms } from '../data/glossary';
import { eligibilityCriteria, lawArticles } from '../data/laws';
import {
  mosQuestionableFields,
  mosStatusLifecycle,
  mosSteps,
  mosTechSpecs,
} from '../data/mos';
import {
  checklistItems,
  paymentGuides,
  prepTopics,
  voivodeshipPaymentLinks,
} from '../data/preparations';
import { searchIndex } from '../data/searchIndex';
import { statsDataset } from '../data/stats';
import { urzadPhases, voivodeshipNotes } from '../data/urzad';
import { getLocalized } from '../i18n';
import enCommon from '../i18n/locales/en/common.json';
import enPages from '../i18n/locales/en/pages.json';

const CYRILLIC_RE = /[А-Яа-яЁё]/;

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

function collectEnglishViolations(value: unknown, path = 'root'): string[] {
  const violations: string[] = [];
  if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      violations.push(...collectEnglishViolations(item, `${path}[${idx}]`));
    });
    return violations;
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    // Detect LocalizedText objects ({ ru: string, en?: string })
    if (typeof record.ru === 'string') {
      if (typeof record.en !== 'string' || record.en.trim().length === 0) {
        violations.push(`Missing/empty 'en' at ${path}`);
      } else if (CYRILLIC_RE.test(record.en)) {
        violations.push(`Cyrillic found in 'en' at ${path}: ${record.en.slice(0, 80)}`);
      }
      return violations;
    }

    // Check OfficialSource / badge / amountLabel / portal labels that accept string | LocalizedText
    for (const [key, val] of Object.entries(record)) {
      if (
        (key === 'label' ||
          key === 'badge' ||
          key === 'amountLabel' ||
          key === 'paymentPageLabel' ||
          key === 'procedurePageLabel') &&
        typeof val === 'string' &&
        CYRILLIC_RE.test(val)
      ) {
        violations.push(`Untranslated Cyrillic string in '${key}' at ${path}.${key}: ${val}`);
      } else if (key !== 'keywords') {
        violations.push(...collectEnglishViolations(val, `${path}.${key}`));
      }
    }
  }
  return violations;
}

describe('Data-wide privacy, URL accuracy, no-IBAN & formatting integrity', () => {
  const allData = {
    eligibilityCriteria,
    lawArticles,
    prepTopics,
    checklistItems,
    paymentGuides,
    voivodeshipPaymentLinks,
    mosSteps,
    mosStatusLifecycle,
    mosTechSpecs,
    mosQuestionableFields,
    urzadPhases,
    voivodeshipNotes,
    faqItems,
    statsDataset,
    glossaryTerms,
    documentTemplates,
    searchIndex,
  };

  const allStrings = collectStrings(allData);

  it('contains zero Telegram links, handles, or chat dump references across all data modules', () => {
    for (const str of allStrings) {
      expect(str).not.toMatch(/t\.me\//i);
      expect(str).not.toMatch(/telegram/i);
      expect(str).not.toMatch(/rezydent_unia_dump/i);
      expect(str).not.toMatch(/(^|\s)@[a-zA-Z0-9_]{3,}/);
    }
  });

  it('contains ZERO Polish 26-digit bank account numbers / IBANs anywhere in data modules', () => {
    for (const str of allStrings) {
      const compactDigits = str.replace(/\s+/g, '');
      expect(compactDigits).not.toMatch(/(PL)?\d{26}/i);
    }
  });

  it('uses verified official domains (no certyfikat.pl typo, no guessed MOS subpath)', () => {
    for (const str of allStrings) {
      expect(str).not.toMatch(/\bcertyfikat\.pl\b/i);
      expect(str).not.toContain('mos.cudzoziemcy.gov.pl/informacje/rezydent-ue');
    }
  });

  it('every LawArticle has original Polish statutory text and specific official links', () => {
    for (const law of lawArticles) {
      expect(law.polishOriginalText.trim().length).toBeGreaterThan(40);
      expect(law.officialSources.length).toBeGreaterThan(0);
    }
  });

  it('contains no raw Markdown backticks in user-facing content strings', () => {
    for (const str of allStrings) {
      expect(str).not.toContain('`');
    }
  });

  it('uses RFC-3986 safe query routes (no double hashes) in searchIndex', () => {
    for (const item of searchIndex) {
      expect(item.route.startsWith('/')).toBe(true);
      expect(item.route).not.toContain('#');
    }
  });

  it('has mathematically consistent min <= median <= max and sampleCases >= 1 across all stats stages', () => {
    const allStages = [
      ...statsDataset.toCaseNumberDays,
      ...statsDataset.toBiometricsDays,
      ...statsDataset.toDecisionMonths,
      ...statsDataset.decisionToCardDays,
      ...statsDataset.submitToCardMonths,
    ];
    expect(allStages.length).toBeGreaterThan(20);
    for (const row of allStages) {
      expect(row.sampleCases).toBeGreaterThanOrEqual(1);
      expect(row.min).toBeLessThanOrEqual(row.median);
      expect(row.median).toBeLessThanOrEqual(row.max);
    }
  });

  it('has 17 categorized letter templates and zero phonetic pronunciationHint fields on glossary terms', () => {
    expect(documentTemplates).toHaveLength(17);
    const validCategories = new Set(['filing', 'updates', 'delays', 'postDecisionAndUsc']);
    for (const tpl of documentTemplates) {
      expect(validCategories.has(tpl.category)).toBe(true);
      expect(tpl.polishBody.trim().length).toBeGreaterThan(80);
    }

    expect(glossaryTerms.length).toBeGreaterThanOrEqual(14);
    for (const term of glossaryTerms) {
      expect('pronunciationHint' in term).toBe(false);
    }
  });

  it('has 24 common FAQs and 10 verified Corner Cases with official sources and unique ids', () => {
    const commonFaqs = faqItems.filter((item) => !item.isCornerCase);
    const cornerCases = faqItems.filter((item) => Boolean(item.isCornerCase));
    expect(commonFaqs).toHaveLength(24);
    expect(cornerCases).toHaveLength(10);

    const ids = new Set(faqItems.map((item) => item.id));
    expect(ids.size).toBe(faqItems.length);
    for (const item of faqItems) {
      expect(item.officialSources.length).toBeGreaterThan(0);
      expect(item.answer.ru.trim().length).toBeGreaterThan(60);
    }
  });

  it('has 14 unique questionable MOS 2.0 wniosek fields, 4 statuses, 4 tech specs, and 7 eligibility criteria', () => {
    expect(mosQuestionableFields).toHaveLength(14);
    expect(new Set(mosQuestionableFields.map((f) => f.id)).size).toBe(14);
    expect(mosStatusLifecycle).toHaveLength(4);
    expect(mosTechSpecs).toHaveLength(4);
    expect(eligibilityCriteria).toHaveLength(7);
    const lawIds = new Set(lawArticles.map((l) => l.id));
    for (const c of eligibilityCriteria) {
      if (c.linkedLawId) {
        expect(lawIds.has(c.linkedLawId)).toBe(true);
      }
    }
  });

  it('validates About page sources & useful resources: links to main chat only (zero message IDs, handles, IBANs, or backticks)', () => {
    const aboutAll = [...aboutSources, ...usefulResources];
    expect(aboutSources.some((s) => s.url === COMMUNITY_CHAT_URL)).toBe(true);
    expect(usefulResources.length).toBeGreaterThanOrEqual(8);

    const aboutStrings = collectStrings(aboutAll);
    for (const str of aboutStrings) {
      expect(str).not.toContain('`');
      expect(str).not.toMatch(/t\.me\/[^/\s]+\/\d+/i); // no individual message links
      expect(str).not.toMatch(/(^|\s)@[a-zA-Z0-9_]{3,}/);
      expect(str.replace(/\s+/g, '')).not.toMatch(/(PL)?\d{26}/i);
    }
  });

  it('has 100% English translation coverage and zero Cyrillic leaks in EN mode across all data modules and locale files', () => {
    const fullContent = {
      ...allData,
      aboutSources,
      usefulResources,
    };
    const violations = collectEnglishViolations(fullContent);
    expect(violations).toEqual([]);

    // Verify all en/*.json strings contain zero Cyrillic
    const enLocaleStrings = collectStrings({ enCommon, enPages });
    for (const str of enLocaleStrings) {
      expect(str).not.toMatch(CYRILLIC_RE);
    }

    // Spot-check getLocalized resolution in 'en' for newly localized labels
    for (const point of statsDataset.monthly2026) {
      expect(getLocalized(point.label, 'en')).not.toMatch(CYRILLIC_RE);
    }
    for (const guide of paymentGuides) {
      expect(getLocalized(guide.amountLabel, 'en')).not.toMatch(CYRILLIC_RE);
    }
    for (const item of [...aboutSources, ...usefulResources]) {
      if (item.badge) {
        expect(getLocalized(item.badge, 'en')).not.toMatch(CYRILLIC_RE);
      }
    }
  });
});
