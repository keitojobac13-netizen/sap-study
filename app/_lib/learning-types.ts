export type FourChoiceQuiz = {
  type: 'four-choice';
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
};

export type OXQuiz = {
  type: 'ox';
  question: string;
  correct: boolean;
  explanation: string;
};

export type OrderingQuiz = {
  type: 'ordering';
  question: string;
  items: string[];
  correctOrder: number[]; // correctOrder[position] = item index
  explanation: string;
};

export type Quiz = FourChoiceQuiz | OXQuiz | OrderingQuiz;

// ─── Rich content blocks ───────────────────────────────────────
// Rendered on the server so the full article text is present in the
// initial HTML (required for search / AdSense crawlers).

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  /** `stack` sets each row as a card on a phone, for tables with long text in three or more columns. */
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][]; stack?: boolean }
  | { type: 'note'; variant: 'tip' | 'warn' | 'info'; title: string; text: string }
  | { type: 'code'; caption?: string; code: string }
  /** A pointer to another page on the site, e.g. a column that goes deeper. */
  | { type: 'link'; href: string; label: string; text?: string }
  /**
   * An affiliate link from the A8.net "広告リンク作成" text-link code: `href`
   * is the px.a8.net URL and `pixel` the 1×1 impression image. Only for
   * articles with `hasAffiliateLinks`. An empty `href` (link code not pasted
   * yet) renders nothing. `audience` states the advertiser's conditions so
   * readers who would be rejected don't click; `cta` is the button wording.
   */
  | {
      type: 'affiliate';
      href: string;
      pixel?: string;
      label: string;
      text: string;
      audience?: string;
      cta: string;
      /** The short copy the article page repeats after the first section. Set by the page, not by hand. */
      compact?: boolean;
    }
  /** A hand-drawn figure from `_components/figures`. Write `|` in the caption at the allowed line breaks. */
  | { type: 'figure'; name: FigureName; caption: string; note?: string }
  /** A short list of links to other pages, each with one line on why to read it. */
  | { type: 'links'; title: string; items: { href: string; label: string; text?: string }[] };

export type FigureName =
  | 'ledger-stack'
  | 'standard-hub'
  | 'control-account'
  | 'auc-phases'
  | 'depreciation-lanes'
  | 'clearing-groups'
  | 'tax-code-lookup'
  | 'settlement-steps'
  | 'withholding-payment'
  | 'cost-object-choice'
  | 'sales-table-flow'
  | 'migration-clearing'
  | 'implementation-cost'
  | 'salary-ranges';

export type Section = {
  id: string;
  title: string;
  /** One-sentence summary. Used for meta description and hub cards. */
  summary?: string;
  /** Legacy plain paragraphs. Kept as a fallback while modules migrate to `body`. */
  content: string[];
  /** Rich article body. When present it replaces `content`. */
  body?: Block[];
  /** Extra search keywords for the section meta tags. */
  keywords?: string[];
  quizzes: Quiz[];
};

export type ModuleContent = {
  id: string;
  title: string;
  description: string;
  /** Longer lead paragraph shown on the module hub page. */
  intro?: string[];
  sections: Section[];
};

/**
 * Expanded article text for a module, authored separately from its quizzes.
 * Keyed by section id so the two files stay independently editable.
 */
export type SectionContent = {
  summary: string;
  body: Block[];
  keywords?: string[];
};

export type ModuleEnrichment = {
  intro: string[];
  sections: Record<string, SectionContent>;
};

/** Fold authored article text into a module's base definition. */
export function enrichModule(
  base: ModuleContent,
  enrichment: ModuleEnrichment | undefined
): ModuleContent {
  if (!enrichment) return base;
  return {
    ...base,
    intro: enrichment.intro,
    sections: base.sections.map((section) => {
      const extra = enrichment.sections[section.id];
      return extra ? { ...section, ...extra } : section;
    }),
  };
}

/** Paragraphs to render for a section, preferring the rich body. */
export function sectionBlocks(section: Section): Block[] {
  if (section.body && section.body.length > 0) return section.body;
  return section.content.map((text) => ({ type: 'p', text }) as Block);
}

/** Plain-text summary for meta descriptions, derived if not authored. */
export function sectionSummary(section: Section): string {
  if (section.summary) return section.summary;
  const first =
    section.body?.find((b): b is Extract<Block, { type: 'p' }> => b.type === 'p')?.text ??
    section.content[0] ??
    '';
  return first.length > 150 ? `${first.slice(0, 147)}…` : first;
}
