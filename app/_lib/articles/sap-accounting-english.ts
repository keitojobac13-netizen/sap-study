import type { ColumnArticle } from './index';

/*
 * Written 2026-12-06 from general product knowledge (SAP S/4HANA FI/CO English
 * UI terms and the site's own glossary for the official Japanese names) and
 * general accounting English (IFRS / US GAAP / UK usage). Topics come from
 * Search Console queries on 2026-12-03: 「消込 英語」系 ~97 impressions,
 * posting date 意味 38, consignment 意味 37, subledger 意味 23,
 * reversal 意味 会計 20, document date 意味 9, reconciliation 会計 用語 9.
 *
 * Angle from the site owner: the hard part is not accounting English itself
 * but SAP's own words mixing with ordinary accounting English.
 */
export const sapAccountingEnglish: ColumnArticle = {
  slug: 'sap-accounting-english',
  status: 'published',
  publishedAt: '2026-12-06',
  category: 'term',
  topic: 'fico',
  cardTitle: 'SAPの会計用語の英語（消込・転記日付など）',
  title: 'SAPの会計用語を英語で｜消込はclearing？reconciliation？SAP用語と一般の会計英語の違い',
  summary:
    '消込・転記日付・伝票・照合勘定などを、SAP画面の英語と、現地の経理に通じる一般の会計英語に分けて整理しました。同じ単語でも意味がずれるもの、SAPにしかない言葉の言い換え、英語から意味を引く一覧もあります。',
  keywords: [
    '消込 英語',
    '消し込み 英語',
    'clearing',
    'reconciliation',
    'posting date 意味',
    'document date 意味',
    'reversal 意味',
    'subledger 意味',
    'consignment 意味',
    '会計用語 英語',
    'SAP 英語',
    '照合勘定',
    'control account',
  ],
  waitlist: 'english',
  related: [
    { label: 'SAPコンサルに必要な英語力', href: '/articles/sap-consultant-english' },
    { label: '転記日付・伝票日付とは？違いと使い分け', href: '/articles/document-date-posting-date' },
    { label: '自動消込で消えない明細', href: '/articles/auto-clearing-f13' },
    { label: 'SAP用語辞典', href: '/dictionary' },
  ],
  body: [
    {
      type: 'p',
      text: '海外の案件や、海外拠点の経理とのやり取りでつまずくのは、会計の英語そのものより、SAPの英語と一般の会計英語が混ざるところです。SAPの画面やマニュアルの英語は、SAPという製品の言葉です。一方で現地の経理担当は、ふだん自分たちが使う会計の英語で話します。',
    },
    {
      type: 'p',
      text: 'たとえば「消込」はSAPの画面では clearing ですが、経理に「clearing は終わった？」と聞くと、別の意味に受け取られることがあります。この記事では、SAPでの言い方と、現地の経理に通じる言い方を並べて整理します。主な読者は、海外案件に入るFIコンサルを想定しています。',
    },

    { type: 'h', text: '混ざり方は3種類ある' },
    {
      type: 'p',
      text: 'SAPの英語と一般の会計英語のずれは、大きく3つに分けられます。どれに当たるかで、気をつけ方が変わります。',
    },
    {
      type: 'table',
      caption: 'SAPの英語と一般の会計英語のずれ方',
      stack: true,
      headers: ['種類', '例', '気をつけること'],
      rows: [
        [
          'SAPにしかない言葉',
          'company code、baseline date、special G/L、fiscal year variant、posting key',
          'SAPを使わない人には通じない。一般の言葉に言い換えるか、最初に意味を説明する',
        ],
        [
          '同じ単語で意味がずれる言葉',
          'clearing、reconciliation account、settlement、document、reversal、open item',
          'いちばん危ない。お互いに通じたつもりで、別のものを指していることがある',
        ],
        [
          '意味は同じで、言い方が違う言葉',
          'vendor と supplier・creditor、posting date と accounting date、GR/IR と GRNI',
          '相手がどちらの言い方をするか知っていれば困らない。国や会社でも違う',
        ],
      ],
    },
    {
      type: 'p',
      text: 'SAPの日本語画面にも同じことが起きています。Reconciliation Account の公式の日本語は「照合勘定」ですが、日本の経理の人は同じものを「統制勘定」と呼ぶことが多いです。英語でも日本語でも、SAPの言葉と会計の言葉は別にある、と考えておくと混乱しにくくなります。',
    },

    { type: 'h', text: '「消込」は英語で何と言う？clearing・reconciliation・matching の違い' },
    {
      type: 'p',
      text: '一番よく迷うのが「消込（けしこみ）」です。売掛金や買掛金の未決済の明細を、入金や支払と突き合わせて決済済みにすることですが、英語では場面によって言い方が変わります。',
    },
    {
      type: 'table',
      caption: '「消込」まわりの英語',
      stack: true,
      headers: ['英語', '意味', '使う場面'],
      rows: [
        [
          'clearing',
          '未決済の明細を、反対側の明細と相殺して決済済みにすること（消込）',
          'SAPの言葉。F-32（得意先の消込）、F-44（仕入先の消込）、F.13（自動消込）などの画面で使う',
        ],
        [
          'matching / apply（cash application）',
          '入金を、どの請求書の分か割り当てること（入金消込）',
          '一般の経理の言葉。"apply the payment to the invoice"、売掛金なら cash application と言う',
        ],
        [
          'reconciliation',
          '2つの記録を突き合わせて、差がないか確かめること（照合）',
          '一般の経理の言葉。bank reconciliation（銀行勘定調整）、account reconciliation（勘定の残高照合）など',
        ],
        [
          'clearing account',
          '一時的に金額を置いておく勘定（仮勘定）',
          '一般の会計では仮勘定の意味。SAPの GR/IR clearing account もこの使い方',
        ],
      ],
    },
    {
      type: 'note',
      variant: 'tip',
      title: '消込を英語で伝えるなら',
      text: 'SAPの操作の話なら "clear the open items"（未決済の明細を消し込む）で通じます。現地の経理に業務として伝えるなら "match the payment to the invoices" や "apply the cash" のほうが伝わりやすいです。reconciliation は「照合」で、消込とは別の作業です。照合した結果として消込をする、という順番になります。',
    },

    { type: 'h', text: '同じ英単語でも、SAPと一般の会計で意味がずれる言葉' },
    {
      type: 'p',
      text: '意味がずれる言葉は、相手が知っている単語なだけに、誤解に気づきにくいものです。会議やメールで出てきたら、どちらの意味か確かめるようにします。',
    },
    {
      type: 'table',
      caption: 'SAPと一般の会計で意味がずれる言葉',
      stack: true,
      headers: ['英単語', 'SAPでの意味', '一般の会計・ビジネスでの意味', '現地の経理に伝えるなら'],
      rows: [
        ['document', '伝票（会計伝票、入出庫伝票など）', '書類・文書', 'journal entry（JE）、journal'],
        ['document number', '伝票番号', '書類の番号', 'journal number、JE number'],
        ['clearing', '消込', '小切手などの決済・交換、仮勘定（clearing account）', 'matching、applying the payment'],
        [
          'reconciliation account',
          '照合勘定。得意先・仕入先などの補助元帳の合計を総勘定元帳に持つ勘定',
          '照合のための勘定、と受け取られやすい',
          'control account',
        ],
        [
          'settlement',
          '決済。内部指図やWBS要素に集めた原価を、原価センタや固定資産などへ振り替えること（CO）',
          '支払・決済（お金のやり取り）',
          '"transfer the costs from the order to …"',
        ],
        [
          'reversal',
          '伝票取消。誤った伝票と反対の仕訳を起こして取り消すこと（FB08 など）',
          '主に reversing entry（前期末の見越し計上を、翌期首に戻す仕訳。洗替）',
          '誤りの取消なら "reverse the wrong entry"、洗替なら "reversing entry"',
        ],
        [
          'open item',
          '未決済明細。まだ消し込まれていない売掛金・買掛金などの明細',
          '照合でまだ説明のついていない差異（bank reconciliation の open items など）',
          'unpaid invoices、outstanding items',
        ],
        [
          'assessment',
          'アセスメント。原価センタの費用を、二次原価要素で他の原価センタへ配賦すること（CO）',
          '査定・評価、税の賦課',
          'cost allocation、recharge（英国系）',
        ],
      ],
    },
    {
      type: 'note',
      variant: 'warn',
      title: 'reversal は特にずれやすい',
      text: 'SAPにも洗替に近い仕組み（見越・繰延伝票を逆仕訳日付で戻す F.81 など）があるので、reversal が「誤りの取消」なのか「翌期首の振り戻し」なのかは、文脈で必ず確かめます。会計監査や決算の場面では、後者の意味で話されることが多いです。',
    },

    { type: 'h', text: '日本語から引く：SAPの英語と、現地の経理に通じる英語' },
    {
      type: 'p',
      text: 'FIでよく出てくる言葉を、SAPの英語（画面やSAP Helpの表記）と、一般の会計で使われる言い方に分けました。一般の言い方は国や会社で違うので、代表的なものを挙げています。英国やインド、シンガポールなど英国式の会計に慣れた人は、売掛金・買掛金を debtors／creditors と呼ぶこともあります。',
    },
    {
      type: 'table',
      caption: 'SAPの日本語・英語と、一般の会計英語',
      stack: true,
      headers: ['SAPの日本語', 'SAPの英語', '一般の会計で通じる言い方', '補足'],
      rows: [
        ['会社コード', 'company code', 'legal entity、entity', 'SAPにしかない言葉。「法人」と言い換える'],
        ['伝票', 'document', 'journal entry、journal', '一般の英語では「書類」の意味。現地の経理には journal entry と言う'],
        ['転記する', 'post', 'post、book、record', 'post は一般の会計でも使う。会話では book が多い'],
        ['転記日付', 'posting date', 'accounting date、GL date', '会計上の日付。この日付で期間が決まる'],
        ['伝票日付', 'document date', 'invoice date、transaction date', '請求書など元の書類の日付'],
        ['転記期間', 'posting period', 'accounting period、period', '"the period is closed" で「締まっている」'],
        ['会計年度バリアント', 'fiscal year variant', '（fiscal year の設定、と説明する）', 'SAPにしかない言葉'],
        ['G/L勘定', 'G/L account', 'GL account、ledger account、nominal account（英国系）', '大きな違いはない'],
        ['照合勘定', 'reconciliation account', 'control account', '一般の会計では「照合のための勘定」と受け取られやすい'],
        ['補助元帳', 'subledger', 'subledger、AR ledger／AP ledger、sales ledger／purchase ledger（英国系）', ''],
        ['消込', 'clearing', 'matching、cash application', 'SAPの操作なら clearing。reconciliation（照合）は別の作業'],
        ['未決済明細', 'open item', 'unpaid invoices、outstanding items', '一般の会計では、照合で残った差異も open items と呼ぶ'],
        ['仕入先', 'vendor（S/4HANAのBPでは supplier）', 'supplier、vendor、creditor（英国系）', '意味は同じ。相手の言い方に合わせる'],
        ['得意先', 'customer', 'customer、debtor（英国系）', '意味は同じ。英国系では debtor と言うことがある'],
        ['支払基準日', 'baseline date', '（支払条件の起算日、と説明する）', 'SAPにしかない言葉。"the date the payment terms start from"'],
        ['支払実行', 'payment run（F110）', 'payment run、payment batch、check run（米国）', ''],
        ['督促処理', 'dunning', 'payment reminders、collections', 'dunning はヨーロッパでは一般にも使う'],
        ['特殊仕訳', 'special G/L transaction', '（頭金・保証などを別の勘定で管理する仕訳、と説明する）', 'SAPにしかない言葉'],
        ['頭金（前払金・前受金）', 'down payment', 'advance payment、prepayment、customer deposit', ''],
        ['未転記伝票（仮伝票）', 'parked document', 'draft entry、"saved but not posted"', 'SAPにしかない言い方'],
        ['伝票取消', 'reversal', 'reversal、"reverse the entry"', '一般の会計では洗替（翌期首の振り戻し）の意味で使うことも多い'],
        ['GR/IR照合勘定', 'GR/IR clearing account', 'GRNI（goods received not invoiced）、accrued liabilities', '意味はほぼ同じ。GR/IR はSAPの言い方'],
        ['外貨評価', 'foreign currency valuation', 'FX revaluation、unrealized FX gain/loss', ''],
        ['残高繰越', 'balance carryforward', 'opening balances、roll forward', ''],
        ['建設仮勘定', 'assets under construction（AuC）', 'assets under construction、construction in progress（CIP、米国）', ''],
        ['決済（CO）', 'settlement', '（cost transfer、と説明する）', '一般の英語では支払・決済の意味になる。原価の振替のことだと説明する'],
        ['配賦', 'allocation / assessment / distribution', 'cost allocation、overhead allocation、recharge', 'SAPでは方法ごとに名前が分かれる'],
        ['内部指図', 'internal order', 'project code、cost collector', 'SAPの言葉'],
        ['原価センタ', 'cost center', 'cost center', '同じ'],
        ['利益センタ', 'profit center', 'profit center', '同じ'],
        ['自動勘定設定', 'account determination', 'account mapping、GL mapping', 'SAPの言葉'],
        ['転記キー', 'posting key', '（借方・貸方と勘定の種類を決めるコード、と説明する）', 'SAPにしかない言葉'],
      ],
    },

    { type: 'h', text: '英語から引く：よく検索される言葉の意味' },
    {
      type: 'p',
      text: '英語の画面や資料で見かけて、意味を調べることが多い言葉です。SAPでの意味を先に書き、一般の会計で意味が違う場合はあわせて書いています。',
    },
    {
      type: 'table',
      caption: '英語からSAPでの意味を引く',
      stack: true,
      headers: ['英語', 'SAPでの意味', '一言'],
      rows: [
        ['posting date', '転記日付', '会計上の日付。どの期間・年度に計上されるかが決まる'],
        ['document date', '伝票日付', '請求書など、元の書類の日付'],
        ['entry date', '入力日', 'システムに登録した日。自動で入る'],
        ['clearing', '消込', '一般の会計では仮勘定や小切手の決済の意味もある'],
        ['clearing date', '消込日', '明細が消し込まれた日'],
        ['reconciliation', '照合', '2つの記録を突き合わせて差を確かめること。消込とは別'],
        ['reconciliation account', '照合勘定', '一般の会計では control account（統制勘定）'],
        ['reversal', '伝票取消（逆仕訳）', '一般の会計では洗替（reversing entry）の意味で使うことも多い'],
        ['subledger', '補助元帳', '得意先・仕入先・固定資産ごとの明細を持つ元帳'],
        ['consignment', 'コンサインメント（委託）', '仕入先の在庫を預かる（仕入先委託）、自社の在庫を得意先に置く（得意先委託）の2つがある'],
        ['open item', '未決済明細', 'まだ消し込まれていない明細'],
        ['line item', '明細', '伝票の1行1行'],
        ['parked document', '未転記伝票（仮伝票）', '保存したが、まだ転記していない伝票'],
        ['down payment', '頭金（前払金・前受金）', '特殊仕訳で別の勘定に計上する'],
        ['accrual', '見越計上', '発生した費用・収益を、支払・入金の前に計上すること'],
        ['company code', '会社コード', '決算書を作る単位。だいたい法人に当たる'],
        ['fiscal year', '会計年度', '4月始まりなど、暦年と違うことがある'],
        ['GR/IR', 'GR/IR照合勘定', '入庫と請求書の差を一時的に置く勘定'],
      ],
    },
    {
      type: 'p',
      text: '転記日付と伝票日付の違いは、別の記事で詳しく書いています。',
    },
    {
      type: 'link',
      href: '/articles/document-date-posting-date',
      label: '転記日付・伝票日付とは？違いと使い分け',
      text: 'Posting Date／Document Date を、決算や消費税の例で',
    },

    { type: 'h', text: '会議やメールで混ざらないようにするコツ' },
    {
      type: 'list',
      items: [
        '最初に、SAPの言葉と現地の言葉を並べた用語表を共有する。上の表のような形で、プロジェクト専用のものを作っておくと後が楽になる',
        'SAPの言葉を使うときは "In SAP, we call this …"（SAPではこれを〜と呼びます）と一言そえる',
        'Tコード（F-32 などの画面のコード）は、SAPを使う人どうしでは通じるが、現地の経理には通じないことが多い。画面名か、やりたい業務で言う',
        'SAPの英語の画面名を確かめたいときは、ログオン言語を EN にしてログインし直すと、同じ画面を英語で見られる',
        '意味がずれる言葉（clearing、settlement、reversal など）が出てきたら、"Do you mean … or …?" とどちらの意味かを聞き返す',
      ],
    },
    {
      type: 'note',
      variant: 'info',
      title: '英語の仕事全体について',
      text: 'SAPコンサルが英語を使う場面と、翻訳ツールやAIで補える範囲は、別の記事でまとめています。',
    },
    {
      type: 'link',
      href: '/articles/sap-consultant-english',
      label: 'SAPコンサルに英語力はどれくらい必要か',
      text: '国内案件なら困らない、でも選べる案件が変わる',
    },

    { type: 'h', text: 'この記事に出てきた名前' },
    {
      type: 'table',
      stack: true,
      headers: ['名前', '種類', '何のためのもの'],
      rows: [
        ['F-32', 'トランザクション', '得意先の未決済明細を消し込む'],
        ['F-44', 'トランザクション', '仕入先の未決済明細を消し込む'],
        ['F.13', 'トランザクション', '条件に合う明細をまとめて自動で消し込む'],
        ['FB08', 'トランザクション', '伝票を取り消す（反対仕訳を起こす）'],
        ['F.81', 'トランザクション', '見越・繰延の伝票を、逆仕訳日付でまとめて戻す'],
        ['F110', 'トランザクション', '支払実行（支払の対象を選んで、まとめて支払う）'],
        ['ログオン言語', '設定', 'SAPにログインするときに選ぶ言語。画面の表示言語が変わる'],
      ],
    },
  ],
};
