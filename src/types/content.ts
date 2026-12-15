export type SupportedLocale = 'ru' | 'en' | 'pl' | 'uk';

export type LocalizedText = {
  ru: string;
} & Partial<Record<Exclude<SupportedLocale, 'ru'>, string>>;

export type VoivodeshipId =
  | 'all'
  | 'mazowieckie'
  | 'malopolskie'
  | 'dolnoslaskie'
  | 'pomorskie'
  | 'wielkopolskie'
  | 'lodzkie'
  | 'podlaskie'
  | 'slaskie';

export type ConcreteVoivodeshipId = Exclude<VoivodeshipId, 'all'>;

export type StatsVoivodeshipId =
  | ConcreteVoivodeshipId
  | 'warminsko_mazurskie'
  | 'podkarpackie'
  | 'kujawsko_pomorskie'
  | 'lubelskie'
  | 'zachodniopomorskie'
  | 'opolskie'
  | 'lubuskie'
  | 'swietokrzyskie';

export type LawTagId =
  | 'core'
  | 'income'
  | 'stay5y'
  | 'absences'
  | 'study'
  | 'blueCard'
  | 'languageB1'
  | 'mos'
  | 'changes2025'
  | 'payments'
  | 'refusal'
  | 'postDecision';

export interface OfficialSource {
  label: string | LocalizedText;
  url: string;
  verifiedAt: string; // ISO date e.g. "2026-12-14"
}

/**
 * Strictly anonymized community practice insight.
 * Intentionally contains NO Telegram links, message IDs, or user identifiers.
 */
export interface CommunityNote {
  id: string;
  period: LocalizedText;
  voivodeship?: ConcreteVoivodeshipId;
  summary: LocalizedText;
  topicTag?: string;
}

export interface EligibilityCriterion {
  id: string;
  articleRef: string;
  title: LocalizedText;
  details: LocalizedText;
  linkedLawId?: string;
}

export interface LawArticle {
  id: string;
  articleCode: string;
  title: LocalizedText;
  /** Original verbatim/excerpted Polish statutory text (shown by default with PL/RU toggle) */
  polishOriginalText: string;
  /** Translated / structured legal summary in active UI language */
  officialSummary: LocalizedText;
  humanExplanation: LocalizedText;
  changeNotice?: LocalizedText;
  verifiedAt: string;
  officialSources: OfficialSource[];
  communityNotes: CommunityNote[];
  tags: LawTagId[];
}

export interface PrepTopic {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  keyRules: LocalizedText[];
  watchOut?: LocalizedText;
  changeNotice?: LocalizedText;
  verifiedAt: string;
  officialSources: OfficialSource[];
  communityNotes: CommunityNote[];
}

export type ChecklistPriority = 'required' | 'recommended' | 'conditional';

export interface ChecklistItem {
  id: string;
  category: 'identity' | 'stay' | 'income' | 'language' | 'housing' | 'fees';
  label: LocalizedText;
  hint: LocalizedText;
  priority: ChecklistPriority;
}

export interface PaymentGuideItem {
  id: string;
  amountLabel: string | LocalizedText;
  title: LocalizedText;
  whenToPay: LocalizedText;
  recipientType: LocalizedText;
  transferTitleExample: string;
  importantNote: LocalizedText;
}

/**
 * Intentionally stores NO bank IBAN / account numbers — only direct official voivodeship links.
 */
export interface VoivodeshipPaymentLink {
  voivodeship: ConcreteVoivodeshipId;
  paymentPageUrl: string;
  paymentPageLabel: string | LocalizedText;
  procedurePageUrl?: string;
  procedurePageLabel?: string | LocalizedText;
  note: LocalizedText;
}

export interface MosStep {
  id: string;
  stepNumber: number;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText[];
  commonPitfall?: LocalizedText;
  verifiedAt: string;
  officialSources: OfficialSource[];
  communityNotes: CommunityNote[];
}

export interface MosQuestionableField {
  id: string;
  fieldLabelPl: string;
  title: LocalizedText;
  whatToWrite: LocalizedText;
  watchOut?: LocalizedText;
  communityTip?: LocalizedText;
}

export interface MosStatusItem {
  id: string;
  statusPl: string;
  tone: 'neutral' | 'amber' | 'emerald';
  meaning: LocalizedText;
}

export interface MosTechSpecItem {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
  gotcha: LocalizedText;
}

export interface UrzadPhase {
  id: string;
  order: number;
  isPostDecision?: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  actions: LocalizedText[];
  changeNotice?: LocalizedText;
  verifiedAt: string;
  officialSources: OfficialSource[];
  communityNotes: CommunityNote[];
}

export interface VoivodeshipNote {
  id: ConcreteVoivodeshipId;
  portalName: string;
  portalUrl: string;
  secondaryPortal?: {
    label: string | LocalizedText;
    url: string;
  };
  paymentPageUrl: string;
  stampDutyAccountHint: LocalizedText;
  typicalWaitRange: {
    min: number;
    max: number;
  };
  practicalTips: LocalizedText[];
  verifiedAt: string;
}

export type FaqCategory =
  | 'eligibility'
  | 'income'
  | 'language'
  | 'mos'
  | 'urzad'
  | 'postDecision';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  /** Marks rare but high-value verified edge cases displayed in the Corner Cases subsection */
  isCornerCase?: boolean;
  question: LocalizedText;
  answer: LocalizedText;
  changeNotice?: LocalizedText;
  verifiedAt: string;
  officialSources: OfficialSource[];
  communityNotes: CommunityNote[];
}

export interface VoivodeshipStageStat {
  voivodeship: StatsVoivodeshipId;
  sampleCases: number;
  median: number;
  min: number;
  max: number;
  mos2Cases?: number;
}

export interface VoivodeshipActivityStat {
  voivodeship: StatsVoivodeshipId;
  mentions: number;
  sharePercent: number;
}

export interface TopicTrendStat {
  id: string;
  label: LocalizedText;
  mentions: number;
  sharePercent: number;
}

export interface MonthlyActivityPoint {
  month: string; // e.g. "2026-04"
  label: string | LocalizedText; // e.g. { ru: "Апр", en: "Apr" }
  messages: number;
}

export interface StatsDataset {
  isPocMock: boolean;
  periodLabel: LocalizedText;
  generatedAt: string;
  messagesAnalyzed2025_2026: number;
  messages2025: number;
  messages2026: number;
  uniqueUsersWithTimelines: number;
  totalStageObservations: number;
  voivodeshipsWithDataCount: number;
  overallDecisionMedianMonths: number;
  toCaseNumberDays: VoivodeshipStageStat[];
  toBiometricsDays: VoivodeshipStageStat[];
  toDecisionMonths: VoivodeshipStageStat[];
  decisionToCardDays: VoivodeshipStageStat[];
  submitToCardMonths: VoivodeshipStageStat[];
  voivodeshipActivity: VoivodeshipActivityStat[];
  topTopics: TopicTrendStat[];
  monthly2026: MonthlyActivityPoint[];
}

export interface GlossaryTerm {
  id: string;
  polishTerm: string;
  translation: LocalizedText;
  explanation: LocalizedText;
}

export type TemplateCategory = 'filing' | 'updates' | 'delays' | 'postDecisionAndUsc';

export interface DocumentTemplate {
  id: string;
  category: TemplateCategory;
  title: LocalizedText;
  purpose: LocalizedText;
  usageNote?: LocalizedText;
  verifiedAt: string;
  polishBody: string;
}

export interface AboutResourceItem {
  id: string;
  group: 'community' | 'legislation' | 'officialPortals' | 'usefulServices';
  title: LocalizedText;
  description: LocalizedText;
  url: string;
  badge?: string | LocalizedText;
}

export interface SearchIndexItem {
  id: string;
  section: 'laws' | 'preparations' | 'mos' | 'urzad' | 'faq' | 'glossary';
  route: string;
  title: LocalizedText;
  snippet: LocalizedText;
  keywords: string;
}
