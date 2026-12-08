import type { ColumnArticle } from './index';
import { MYVISION_BLOCK, SAP_TENSHOKU_BLOCK } from '../sap-companies';

/*
 * Drafted 2026-12-08 from the site owner's answers (2026-12-07/08):
 * - Starting from maintenance is uncommon (some companies do it). New grads
 *   usually join a project as support for a module consultant. Some ABAP
 *   engineers move to module consulting using the area they built for; their
 *   struggle is explaining to customers. PMO staff may not know SAP and
 *   mostly stay in PMO. Module leads have built up that module (FI for
 *   accounting); starting as a lead is rare.
 * - First-year work: minutes, meeting wrap-ups, customizing, testing.
 *   Standing on your own: around year 4 if quick (no single criterion, so
 *   written as signs). Growth is felt in small things: being asked for by
 *   name, a boss asking "what do you think" (e.g. how to decide the
 *   operation of one accounting process).
 * - Lead vs member: coordinating with customer managers, deciding the
 *   boundary with other modules, estimates.
 * - People who stall: no own view or don't voice it, passive, can't explain
 *   what they can do.
 * - Independence: more common with age, mostly 40s-50s, some in their 30s;
 *   some incorporate for tax. Owner's impression: harder now (insourcing).
 * The owner asked that entry routes be shown as examples, not as "only 3".
 * Other routes (accounting staff, in-house SE, other IT consulting) are
 * written as general patterns, not the owner's observation.
 *
 * Research for "why independence is harder" (2026-12-08): public data on
 * freelance SAP rates still shows high rates (most listed jobs over 1M yen a
 * month on agency sites), so the page does not claim rates are falling.
 * Dentsu Soken SAP user survey 2025 (published 2025-12-17, 295 companies,
 * via enterprisezine.jp/news/detail/23392): S/4HANA share still rising but
 * growth slowing; more ECC users consider third-party maintenance or a
 * non-S/4 ERP. Used as "the migration peak will pass". No survey on
 * insourcing of SAP staff was found, so insourcing stays an impression.
 * Agency pages say upper-phase / lead experience is what gets contracts.
 */
export const sapConsultantCareerPath: ColumnArticle = {
  slug: 'sap-consultant-career-path',
  status: 'published',
  publishedAt: '2026-12-08',
  category: 'career',
  topic: 'career',
  cardTitle: 'SAPコンサルのキャリアパス',
  title: 'SAPコンサルのキャリアパス｜入り方の例と、一人立ち・リード・独立までの段階',
  summary:
    'SAPコンサルのキャリアは一本道ではありません。新卒で補佐から入る、ABAPエンジニアから移るなど、よくある入り方の例と、補佐・一人立ち・リードの各段階で任される仕事、次に進む人と伸び悩む人の違い、独立の実情を整理しました。',
  keywords: [
    'SAPコンサル',
    'キャリアパス',
    'キャリア',
    '新卒',
    '未経験',
    'ABAP',
    'PMO',
    'モジュールリード',
    '独立',
    'フリーランス',
    '転職',
  ],
  hasAffiliateLinks: true,
  related: [
    { label: 'SAPコンサルはきつい？', href: '/articles/sap-consultant-hard' },
    { label: 'SAPコンサルの年収', href: '/articles/sap-consultant-salary' },
    { label: 'SAPフリーランスの単価と働き方', href: '/articles/sap-freelance-rates' },
    { label: 'SAPのキャリアガイド', href: '/career' },
  ],
  body: [
    {
      type: 'p',
      text: 'SAPコンサルのキャリアパスは、「保守から始めて、導入を経験し、リーダーになり、最後は独立」という一本道で説明されることがあります。ただ、実際の現場はもう少しばらばらです。保守から始める人はそれほど多くありませんし、ABAPエンジニアやPMOなど、別の役割から入ってくる人もいます。',
    },
    {
      type: 'p',
      text: 'この記事では、よくある入り方の例と、入ったあとに補佐、一人立ち、リードと進んでいく各段階で何を任されるかを整理します。次の段階に進む人と伸び悩む人の違い、独立の実情もあわせて書きます。',
    },

    { type: 'h', text: '一言でいうと、入り方はいろいろ、進み方は似ている' },
    {
      type: 'list',
      items: [
        '入り方：新卒で導入プロジェクトの補佐から入る人が多いが、ABAPエンジニアや経理の経験者など、別の経歴から入る人もいる',
        '進み方：補佐として経験を積み、早ければ4年目くらいで一人立ちし、そこから1つのモジュールを深めた人がリードになる',
        'その先：社内で上の職位に進む、会社を変える、独立するなどに分かれる。独立は40〜50代が中心',
      ],
    },

    { type: 'h', text: 'よくある入り方の例' },
    {
      type: 'p',
      text: 'SAPコンサルへの入り方は決まった数があるわけではありません。ここでは、現場でよく見かける例をいくつか挙げます。',
    },
    {
      type: 'table',
      caption: 'SAPコンサルへの入り方の例',
      stack: true,
      headers: ['入り方', 'どんな人か', '入ったあとの特徴'],
      rows: [
        [
          '新卒・第二新卒で導入プロジェクトに入る',
          'SAPの知識がないまま配属される人が多い',
          'モジュールコンサル（会計や販売など、1つの領域を担当するコンサル）の補佐として、実務の中で覚えていく。一番多い入り方',
        ],
        [
          'ABAPエンジニアからモジュールコンサルへ',
          'ABAP（SAPの開発言語）で開発をしていた人が、担当していた業務の領域を強みにして移る',
          'システムの中身が分かるのは強み。一方で、お客様に説明する経験が少なく、コンサルらしい仕事に慣れるまで苦労しやすい',
        ],
        [
          'PMOとして入る',
          'PMO（プロジェクトの進み具合や課題を管理する役割）は、SAPを知らずに入る人もいる',
          '多くはそのままPMOの仕事を続ける。モジュールコンサルに移る人は多くない',
        ],
        [
          '経理・情シスなどの実務経験から',
          '事業会社でSAPを使う側、管理する側だった人が、コンサルに転職する',
          '業務を知っているのが強み。会計の実務を知っている人は、会計のモジュール（FI）で重宝される',
        ],
        [
          'ほかのITコンサル・SIerから',
          'SAP以外のシステムの導入や開発をしていた人',
          'プロジェクトの進め方は分かっているので、SAPの知識を足していく形になる',
        ],
      ],
    },
    {
      type: 'p',
      text: '保守の担当から始める会社もありますが、多くはありません。新卒の場合、まず導入プロジェクトに入って、先輩コンサルの下で経験を積むのが一般的です。',
    },
    {
      type: 'note',
      variant: 'info',
      title: 'いきなりリードから始まることは、まずない',
      text: 'モジュールのリード（1つのモジュールのチームをまとめる役）になるのは、その領域の経験を積んできた人です。会計のリードなら、会計のモジュールを何年も担当してきた人がなります。ほかの経歴で実績がある人でも、SAPのプロジェクトでいきなりリードを任されることはほとんどありません。',
    },

    { type: 'h', text: '入ったあとの段階と、任される仕事' },
    {
      type: 'p',
      text: '入り方が違っても、モジュールコンサルとして進んでいく段階は似ています。年数はあくまで目安で、会社や案件で大きく変わります。',
    },
    {
      type: 'table',
      caption: 'モジュールコンサルの段階ごとの仕事',
      stack: true,
      headers: ['段階', '年数の目安', '主な仕事'],
      rows: [
        [
          '補佐',
          '1〜3年目くらい',
          '議事録、会議のラップアップ（決まったことと宿題のまとめ）、SAPのカスタマイズ（設定）、テストの担当',
        ],
        [
          '一人立ち',
          '早ければ4年目くらい',
          '担当する業務の範囲を任され、お客様との打ち合わせ、設計、設定、テストを自分で進める',
        ],
        [
          'リード',
          '人による',
          'お客様の部長クラスとの調整、ほかのモジュールとの境界の決め方、見積もり、チームの作業の割り振り',
        ],
      ],
    },
    {
      type: 'p',
      text: '補佐の時期の仕事は地味に見えますが、どれも次の段階の土台になります。議事録やラップアップを書くと、お客様が何を気にしていて、何が決まらずに残っているかが分かるようになります。カスタマイズとテストを担当すると、業務の話がSAPのどの設定につながるかが分かるようになります。',
    },
    {
      type: 'p',
      text: 'リードになると、自分で設定する時間は減り、決める仕事と調整する仕事が増えます。たとえば会計と販売の間で、どちらのモジュールで何を持つかを決めるのはリードの仕事です。お客様の部長に方針を説明したり、追加の作業にどれだけの工数（作業時間）がかかるかを見積もったりもします。',
    },

    { type: 'h', text: '一人立ちしたと言えるサイン' },
    {
      type: 'p',
      text: '「何年目になったら一人立ち」という決まりはありませんし、周りが一つの基準で判断しているわけでもありません。ただ、次のようなことが増えてくると、一人で任せられる人として見られ始めていると考えてよいです。',
    },
    {
      type: 'list',
      items: [
        'お客様から、名指しで相談が来る',
        '上司から「これ、どう思う？」と意見を聞かれる',
        '担当する業務について、お客様からの質問に持ち帰らずに答えられることが増える',
        '打ち合わせの論点を、自分で整理して進められる',
      ],
    },
    {
      type: 'p',
      text: '成長の実感は、要件定義を一人で回すような大きな出来事だけで得られるものではありません。お客様に名指しで相談されると、一人のコンサルとして認められたと感じます。上司に意見を聞かれる場面も同じです。たとえば、会計の業務の1つについて、運用をどう決めていけばいいかを聞かれる、といったことです。こうした小さな変化が積み重なって、一人立ちにつながっていきます。',
    },

    { type: 'h', text: '次の段階に進む人、伸び悩む人' },
    {
      type: 'p',
      text: '年数がたっても次の段階に進めない人には、共通する点があります。',
    },
    {
      type: 'table',
      caption: '伸び悩む人と、次に進む人の違い',
      stack: false,
      headers: ['伸び悩む人', '次に進む人'],
      rows: [
        ['自分の考えを持たない、持っていても口に出さない', '「自分ならこうする」を言葉にして、お客様や上司と話す'],
        ['言われた作業だけをこなす。消極的', '任された範囲の外にも関心を持ち、手を挙げる'],
        ['自分に何ができるかを、周りに説明できない', '担当した業務と、できることを具体的に言える'],
      ],
    },
    {
      type: 'p',
      text: '特に大事なのは、自分の考えを持って口に出すことです。上司から「どう思う？」と聞かれるのは、考えを言う人だからです。考えを言わない人には、そもそも聞かれません。正解でなくても、理由をつけて意見を言う習慣が、次の段階への近道になります。',
    },
    {
      type: 'p',
      text: '「何ができるかを説明できる」ことは、社内で評価されるときだけでなく、転職や独立のときにも必要になります。担当したモジュール、工程、業務（たとえば「固定資産の要件定義から稼働まで」）を、普段から言えるようにしておくと困りません。',
    },

    { type: 'h', text: 'リードのあとの分かれ道' },
    {
      type: 'p',
      text: 'リードの経験を積んだあとは、大きく分けて次のような道があります。どれが正解というわけではなく、何を大事にしたいかで選びます。',
    },
    {
      type: 'table',
      caption: 'リードのあとの主な道',
      stack: true,
      headers: ['道', 'どんな仕事になるか'],
      rows: [
        ['社内で上の職位に進む', '複数のモジュールやプロジェクト全体を見る立場になり、案件の獲得や人の管理も増える'],
        ['ほかの会社に移る', 'コンサルティングファームからSIer、またはその逆など、案件の種類や働き方を変える'],
        ['事業会社に移る', 'SAPを使う会社の情シスなどで、自社のシステムを見る側になる'],
        ['独立する', 'フリーランスとして、プロジェクトごとに契約して参加する'],
      ],
    },
    {
      type: 'link',
      href: '/articles/consultant-vs-inhouse-se',
      label: 'SAPコンサルと社内SEの違い',
      text: '事業会社の情シスに移る場合の仕事の違い',
    },

    { type: 'h', text: '独立の実情' },
    {
      type: 'p',
      text: '独立してフリーランスになる人は、年齢が上がるほど多くなります。中心は40〜50代で、30代で独立している人もたまにいます。売上が大きくなると、法人を作って税金の負担を抑える人もいます。',
    },
    {
      type: 'p',
      text: '公開されている案件の情報を見ると、SAPのフリーランスの契約単価は今のところ高い水準にあります。ただ、これから独立を考えるなら、次の点は頭に入れておいたほうがよいです。',
    },
    {
      type: 'list',
      items: [
        '2027年の移行の山が過ぎたあと：古いSAP（ECC）から新しいS/4HANAへの移行が、ここ数年の案件を支えています。電通総研の「SAPユーザー意識調査」2025年度版では、S/4HANAを使う会社の割合は増え続けている一方で、増え方は鈍くなっていて、S/4HANA以外を検討する会社も増えています',
        '内製化の流れ：SAPを使う会社が、外部に任せていた仕事を自社の社員で担おうとする動きがあり、外部の人が入る余地が減る場面もあります',
        '求められる経験：フリーランスは即戦力として呼ばれるので、要件定義から稼働までの経験や、リードの経験がないと案件を取りにくい',
      ],
    },
    {
      type: 'p',
      text: '独立は、リードまでの経験を積んでから考える道です。単価の目安や、契約単価と手取りの差は、別の記事でまとめています。',
    },
    {
      type: 'link',
      href: '/articles/sap-freelance-rates',
      label: 'SAPフリーランスの単価と働き方',
      text: '契約単価の目安と、手取りとの差',
    },

    { type: 'h', text: '今の会社で次の段階に進めないなら' },
    {
      type: 'p',
      text: '次の段階に進めるかどうかは、本人の努力だけでなく、入れる案件にも左右されます。いつも同じ工程だけを担当している、リードの席が空かない、という状態なら、会社を変えることで任される範囲が広がることもあります。',
    },
    {
      type: 'p',
      text: '自分の経験がほかの会社でどう評価されるか、どの段階の役割で入れそうかは、転職エージェントに聞くと早く分かります。すぐに転職するつもりがなくても、選択肢を知る目的で相談して構いません。コンサルティングファームへの転職を考えるなら、コンサル転職に強いエージェントが向いています。',
    },
    MYVISION_BLOCK,
    {
      type: 'p',
      text: 'SIerやSAP専門の会社も含めて、SAPの仕事に絞って相談したい場合は、SAP専門のエージェントも選択肢になります。',
    },
    SAP_TENSHOKU_BLOCK,

    { type: 'h', text: 'この記事に出てきた名前' },
    {
      type: 'table',
      stack: true,
      headers: ['名前', '種類', '何のためのもの'],
      rows: [
        ['モジュールコンサル', '役割', '会計（FI）や販売（SD）など、SAPの1つの領域を担当するコンサル'],
        ['ABAP', '開発言語', 'SAPの中で動く機能を作るための言語'],
        ['PMO', '役割', 'プロジェクトの進み具合、課題、会議などを管理する'],
        ['ラップアップ', '会議', '会議の最後に、決まったことと宿題をまとめること'],
        ['カスタマイズ', '設定', 'SAPの標準機能を、お客様の業務に合わせて設定すること'],
        ['工数', '管理', '作業にかかる時間。見積もりや契約の範囲の判断に使う'],
        ['ECC / S/4HANA', '製品', 'SAPの古い基幹システムと、その後継の新しい基幹システム'],
        ['内製化', '方針', '外部に任せていた仕事を、自社の社員で担うようにすること'],
      ],
    },
  ],
};
