import Link from 'next/link';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Breadcrumbs from './Breadcrumbs';
import Icon from './Icon';
import { cardTitle, getArticle, visibleArticles, type ColumnArticle } from '../_lib/articles';
import { homePath, articlePath } from '../_lib/routes';

export const CAREER_HUB_TITLE = 'SAPのキャリアガイド';

/** 「どこから読む？」: one starting point per reader situation. */
const STARTS: { situation: string; slugs: string[] }[] = [
  {
    situation: 'これからSAPの仕事に就きたい',
    slugs: ['sap-company-types', 'consultant-vs-inhouse-se'],
  },
  {
    situation: 'SAPの経験を活かして転職したい',
    slugs: ['sap-company-axes', 'sap-consultant-salary'],
  },
  {
    situation: '会社を辞めて独立したい',
    slugs: ['sap-freelance-rates'],
  },
  {
    situation: '今の仕事で評価を上げたい',
    slugs: ['sap-certification-value', 'sap-consultant-english'],
  },
];

type Group = { id: string; label: string; lead: string; slugs: string[] };

/**
 * The full list, by what the reader wants to decide. Company profiles are
 * added to 「会社を選ぶ」 automatically, so a new one needs no edit here.
 */
const GROUPS: Group[] = [
  {
    id: 'basics',
    label: 'SAPの仕事を知る',
    lead: '同じSAPの仕事でも、どの会社で、どの立場で関わるかで毎日の中身は大きく変わります。まずは全体の地図から。',
    slugs: ['sap-company-types', 'consultant-vs-inhouse-se', 'sap-modules'],
  },
  {
    id: 'money',
    label: '働き方とお金',
    lead: '会社員のコンサル、社内SE、フリーランスで、収入の決まり方と働き方がどう違うか。',
    slugs: ['sap-consultant-salary', 'sap-freelance-rates'],
  },
  {
    id: 'companies',
    label: '会社を選ぶ',
    lead: 'SAPの仕事が多い会社を、案件の種類・担当範囲・育て方などの観点で比べます。各社の記事は、会社の評判ではなくSAPの事業の中身を見ています。',
    slugs: ['sap-company-axes', 'sap-partner-excellence-2026', 'accenture-abeam-sap'],
  },
  {
    id: 'skills',
    label: 'スキルで差をつける',
    lead: '認定資格と英語。どちらも「持っていないと困る」より「持っていると選べる案件が増える」ものです。',
    slugs: [
      'sap-certification-value',
      'sap-consultant-english',
      'sap-cert-c-act',
      'sap-cert-c-sigvt',
      'sap-cert-c-baipa',
      'sap-cert-c-sac',
    ],
  },
];

function articlesFor(slugs: string[]): ColumnArticle[] {
  return slugs.map((s) => getArticle(s)).filter((a): a is ColumnArticle => a !== undefined);
}

export default function CareerHubPage() {
  const listed = new Set(GROUPS.flatMap((g) => g.slugs));
  const groups = GROUPS.map((g) => {
    const articles = articlesFor(g.slugs);
    if (g.id === 'companies') {
      // Newest first, like the column list.
      articles.push(...visibleArticles().filter((a) => a.topic === 'companies' && !listed.has(a.slug)));
    }
    if (g.id === 'skills') {
      articles.push(...visibleArticles().filter((a) => a.topic === 'career' && !listed.has(a.slug)));
    }
    return { ...g, articles };
  }).filter((g) => g.articles.length > 0);

  return (
    <div lang="ja" className="min-h-screen flex flex-col bg-paper">
      <SiteHeader lang="ja" switchPath={homePath('en')} />

      <main id="main" className="flex-1 px-5 sm:px-8 pt-10 pb-4">
        <div className="max-w-[42rem] mx-auto">
          <Breadcrumbs lang="ja" items={[{ label: 'キャリア' }]} />

          <h1 className="mt-8 text-[1.7rem] sm:text-[2.05rem] font-bold text-ink leading-[1.35] tracking-tight">
            {CAREER_HUB_TITLE}
          </h1>
          <p className="text-ink-soft leading-[1.9] mt-4 text-[0.95rem] sm:text-base">
            SAPの仕事に就きたい人、SAPの経験を次の仕事に活かしたい人に向けて、働き方・会社選び・資格・英語の記事をまとめました。SAPの経験は、モジュールや担当した工程がそのまま求人の条件になるので、自分の経験を言葉にできると選べる道が増えます。
          </p>

          <section aria-labelledby="start" className="mt-10 bg-ground border border-rule rounded-lg p-5 sm:p-6">
            <h2 id="start" className="text-[1.1rem] font-bold text-ink">
              どこから読む？
            </h2>
            <dl className="mt-2 divide-y divide-rule">
              {STARTS.map(({ situation, slugs }) => {
                const articles = articlesFor(slugs);
                if (articles.length === 0) return null;
                return (
                  <div key={situation} className="py-3.5">
                    <dt className="text-[0.92rem] font-bold text-ink [word-break:auto-phrase]">{situation}</dt>
                    <dd className="mt-1.5">
                      <ul className="space-y-1.5">
                        {articles.map((a) => (
                          <li key={a.slug}>
                            <Link
                              href={articlePath(a.slug)}
                              className="flex items-center gap-2 text-[0.9rem] text-ink-soft hover:text-accent transition-colors"
                            >
                              <Icon name="arrow-right" className="w-3.5 h-3.5 flex-shrink-0" />
                              {cardTitle(a)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>

          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mt-12 scroll-mt-20">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-2">
                <h2 id={`${g.id}-h`} className="text-[1.2rem] sm:text-[1.3rem] font-bold text-ink">
                  {g.label}
                </h2>
                <span className="shrink-0 text-[0.75rem] text-ink-mute">{g.articles.length}本</span>
              </div>
              <p className="mt-2 text-[0.85rem] text-ink-mute leading-[1.8]">{g.lead}</p>
              <ul className="mt-4 grid grid-cols-1 gap-3">
                {g.articles.map((a) => (
                  <li key={a.slug} className="flex">
                    <Link
                      href={articlePath(a.slug)}
                      className="group flex flex-col w-full bg-paper border border-rule rounded-lg px-5 py-4 hover:border-ink-mute hover:bg-ground transition-colors"
                    >
                      <h3 className="text-[1.02rem] sm:text-[1.08rem] font-bold text-ink leading-snug [word-break:auto-phrase] group-hover:text-accent transition-colors">
                        {cardTitle(a)}
                      </h3>
                      <p className="mt-1.5 text-[0.86rem] text-ink-soft leading-[1.8] line-clamp-2">{a.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter lang="ja" />
    </div>
  );
}
