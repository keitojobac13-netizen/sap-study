import type { ModuleContent, ModuleEnrichment, Quiz } from '../learning-types';
import { enrichModule } from '../learning-types';
import type { Language, ModuleKey } from '../i18n';
import { cardTitle, getArticle, type ColumnArticle } from '../articles';
import { MODULE_CONTENT_UPDATED } from '../site-info';
import { articlePath } from '../routes';
import { fiContent } from './fi-content';
import { coContent } from './co-content';
import { sdContent } from './sd-content';
import { mmContent } from './mm-content';
import { ppContent } from './pp-content';
import { abapContent } from './abap-content';
import { basisContent } from './basis-content';
import { psContent } from './ps-content';
import { fiQuizzes } from './fi-quizzes';
import { coQuizzes } from './co-quizzes';
import { sdQuizzes } from './sd-quizzes';
import { mmQuizzes } from './mm-quizzes';
import { ppQuizzes } from './pp-quizzes';
import { fi } from './fi';
import { co } from './co';
import { sd } from './sd';
import { mm } from './mm';
import { pp } from './pp';
import { abap } from './abap';
import { basis } from './basis';
import { ps } from './ps';

export const MODULE_KEYS: readonly ModuleKey[] = [
  'fi', 'co', 'sd', 'mm', 'pp', 'abap', 'basis', 'ps',
] as const;

const BASE: Record<ModuleKey, Record<Language, ModuleContent>> = {
  fi, co, sd, mm, pp, abap, basis, ps,
};

/**
 * Long-form article text lives in `<module>-content.ts` alongside the quiz
 * definitions. Modules not listed here still render their original
 * paragraphs, so content can be expanded one module at a time.
 */
const CONTENT: Partial<Record<ModuleKey, Record<Language, ModuleEnrichment>>> = {
  fi: fiContent,
  co: coContent,
  sd: sdContent,
  mm: mmContent,
  pp: ppContent,
  abap: abapContent,
  basis: basisContent,
  ps: psContent,
};

/**
 * Additional practice questions, kept in `<module>-quizzes.ts` keyed by
 * section id and appended after the originals. Appending (never inserting)
 * keeps readers' saved answers aligned with the questions they belong to.
 */
type ExtraQuizzes = Record<string, Quiz[]>;

const EXTRA_QUIZZES: Partial<Record<ModuleKey, Record<Language, ExtraQuizzes>>> = {
  fi: fiQuizzes,
  co: coQuizzes,
  sd: sdQuizzes,
  mm: mmQuizzes,
  pp: ppQuizzes,
};

function withExtraQuizzes(mod: ModuleContent, extra: ExtraQuizzes | undefined): ModuleContent {
  if (!extra) return mod;
  return {
    ...mod,
    sections: mod.sections.map((section) => {
      const added = extra[section.id];
      return added ? { ...section, quizzes: [...section.quizzes, ...added] } : section;
    }),
  };
}

/**
 * Columns that go deeper on a topic a section only touches. Japanese only,
 * like the columns themselves. The link is appended to the end of the section
 * body, and skipped while the column is still a draft. A section may list
 * several columns; they are linked in the order given.
 */
const SECTION_ARTICLES: Partial<Record<ModuleKey, Record<string, string | string[]>>> = {
  fi: {
    'fi-overview': 'fi-beginner-pitfalls',
    'fi-journal': 'document-date-posting-date',
    'fi-ap': ['f110-payment-medium', 'withholding-tax-setup'],
    'fi-ar': ['auto-clearing-f13', 'balance-vs-open-item-migration'],
    'fi-closing': 'fiscal-year-change',
    'fi-fx-valuation': 'fx-valuation-reset',
  },
  co: { 'co-product-costing': 'ck24-mark-release', 'co-internal-order': 'cost-object-choice' },
  sd: {
    pricing: 'sap-consumption-tax',
    'returns-credit': 'credit-memo-debit-memo',
    'shipping-billing': ['goods-issue-shipping', 's4hana-table-flow'],
    'customer-master': 'bp-master',
  },
  mm: { 'special-procurement': 'consignment', 'vendor-master': 'bp-master', 'goods-receipt-invoice': 's4hana-table-flow' },
  pp: { 'production-confirmation': 'backflush' },
  abap: { 'abap-overview': 'ricefw', 'abap-debugging-error': 'addon-tracing' },
  basis: { 'basis-user-auth': 'sap-error-triage' },
  ps: { 'ps-settlement': 'wbs-settlement-error', 'ps-wbs': 'cost-object-choice' },
};

function withArticleLinks(
  mod: ModuleContent,
  links: Record<string, string | string[]> | undefined
): ModuleContent {
  if (!links) return mod;
  return {
    ...mod,
    sections: mod.sections.map((section) => {
      const slugs = [links[section.id] ?? []].flat();
      const articles = slugs.map(getArticle).filter((a) => a !== undefined);
      if (articles.length === 0 || !section.body) return section;
      return {
        ...section,
        body: [
          ...section.body,
          ...articles.map((article) => ({
            type: 'link' as const,
            href: articlePath(article.slug),
            label: cardTitle(article),
          })),
        ],
      };
    }),
  };
}

const REGISTRY = Object.fromEntries(
  (Object.keys(BASE) as ModuleKey[]).map((key) => [
    key,
    {
      ja: withArticleLinks(
        withExtraQuizzes(enrichModule(BASE[key].ja, CONTENT[key]?.ja), EXTRA_QUIZZES[key]?.ja),
        SECTION_ARTICLES[key]
      ),
      en: withExtraQuizzes(enrichModule(BASE[key].en, CONTENT[key]?.en), EXTRA_QUIZZES[key]?.en),
    },
  ])
) as Record<ModuleKey, Record<Language, ModuleContent>>;

export function isModuleKey(value: string): value is ModuleKey {
  return (MODULE_KEYS as readonly string[]).includes(value);
}

export function getModule(key: ModuleKey, lang: Language): ModuleContent {
  return REGISTRY[key][lang];
}

/** Section ids are shared across languages; ja is the source of truth. */
export function getSectionIds(key: ModuleKey): string[] {
  return REGISTRY[key].ja.sections.map((s) => s.id);
}

export function getSection(key: ModuleKey, lang: Language, sectionId: string) {
  const mod = REGISTRY[key][lang];
  const index = mod.sections.findIndex((s) => s.id === sectionId);
  if (index === -1) return null;
  return {
    module: mod,
    section: mod.sections[index],
    index,
    prev: index > 0 ? mod.sections[index - 1] : null,
    next: index < mod.sections.length - 1 ? mod.sections[index + 1] : null,
  };
}

function linkedArticles(key: ModuleKey, sectionIds: string[]): ColumnArticle[] {
  const links = SECTION_ARTICLES[key] ?? {};
  const slugs = [...new Set(sectionIds.flatMap((id) => [links[id] ?? []].flat()))];
  return slugs.map(getArticle).filter((a) => a !== undefined);
}

/** Columns linked from any section of the module, in section order. Japanese only. */
export function moduleArticles(key: ModuleKey): ColumnArticle[] {
  return linkedArticles(key, getSectionIds(key));
}

function latest(dates: string[]): string {
  return dates.reduce((a, b) => (a > b ? a : b));
}

function publishedDates(articles: ColumnArticle[]): string[] {
  return articles.flatMap((a) => (a.status === 'published' ? [a.updatedAt ?? a.publishedAt] : []));
}

/**
 * When a section page last changed: its module's content, or a column it
 * links to being published, whichever is later.
 */
export function sectionUpdated(key: ModuleKey, sectionId: string): string {
  return latest([MODULE_CONTENT_UPDATED[key], ...publishedDates(linkedArticles(key, [sectionId]))]);
}

/** When a module hub last changed, including the columns it now lists. */
export function moduleUpdated(key: ModuleKey): string {
  return latest([MODULE_CONTENT_UPDATED[key], ...publishedDates(moduleArticles(key))]);
}

/** Every (module, section) pair, for sitemap and static params generation. */
export function allSectionPaths(): { module: ModuleKey; section: string }[] {
  return MODULE_KEYS.flatMap((key) =>
    getSectionIds(key).map((section) => ({ module: key, section }))
  );
}
