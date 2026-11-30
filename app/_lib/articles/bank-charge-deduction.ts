import type { ColumnArticle } from './index';

/*
 * Sources checked on 2026-11-29:
 * - SAP Help, SAP S/4HANA, Japan localization: Payments by Domestic Bank
 *   Transfer (26b08c9979fa435faafcf6033ca0cf93/7b6ad0531d8b4208e10000000a174cb4):
 *   F110 with the supplied payment method T and FBPM create Zengin files
 *   (JP_ZENGINKYO_XML); the payment run calculates and posts bank charges;
 *   IMG under Payment Media > Country-Specific Settings > Domestic Bank
 *   Transfer (Japan): Define Bank Charges for Japan, Define Bank Charges for
 *   Japan (TDT), Define Accounts for Bank Charges (Japan), merged bank groups.
 *   The run posts the payment, the bank charges and the VAT; documents differ
 *   for "charges debited to paying company code" and "charges debited to payee".
 * - Search results (sapdocs, SAP KBA previews): OBA3 customer tolerance
 *   groups write off small differences automatically; OBXL sets the accounts
 *   for payment differences; reason codes classify differences. A KBA notes
 *   small differences can be posted with a tax code and get a tax line.
 *
 * Not confirmed, worded loosely on purpose: where the payer/payee indicator
 * for Japan bank charges sits in the BP master, the bank statement
 * interpretation details, and the consumption-tax treatment (that is the
 * company's and its tax adviser's call; the article only lays out options).
 */
export const bankChargeDeduction: ColumnArticle = {
  slug: 'bank-charge-deduction',
  status: 'published',
  publishedAt: '2026-11-30',
  category: 'term',
  topic: 'fico',
  cardTitle: '振込手数料の差し引きをSAPでどう処理するか',
  title: 'SAPで振込手数料（先方負担）をどう処理するか｜入金差額の許容差異・理由コードと、支払時の差し引き',
  summary:
    '請求10万円に対して、振込手数料を引いた99,560円が入金される。日本ではよくあるこの差額を、SAPでは許容差異と理由コードで処理します。自社が支払うときに手数料を差し引く日本向けの機能とあわせて、導入で決めることをまとめました。',
  keywords: [
    '振込手数料',
    '先方負担',
    '入金差額',
    '許容差異',
    'OBA3',
    '理由コード',
    'OBBE',
    'OBXL',
    '残額処理',
    'F110',
    '全銀',
    'SAP FI',
  ],
  related: [
    { label: '売掛金管理（FI-AR）', href: '/fi/fi-ar' },
    { label: '買掛金管理（FI-AP）', href: '/fi/fi-ap' },
    { label: '自動消込（F.13）で消し込まれない原因', href: '/articles/auto-clearing-f13' },
    { label: 'SAPの税コードとは', href: '/articles/sap-consumption-tax' },
  ],
  body: [
    {
      type: 'p',
      text: '日本の取引では、振込手数料を受け取る側が負担する「先方負担」の取り決めがよくあります。この場合、支払う側は請求額から手数料を差し引いて振り込むので、受け取る側には請求額より少ない金額が入金されます。',
    },
    {
      type: 'p',
      text: 'SAPは海外の製品なので、この「数百円だけ少ない入金」を前提にした専用の画面があるわけではありません。入金側は許容差異と理由コードという一般的な仕組みで処理し、支払側は日本向けに用意された手数料の機能を使います。この記事では、両方の考え方と、導入プロジェクトで決めておくことをまとめます。',
    },
    {
      type: 'note',
      variant: 'info',
      title: 'そもそも、誰が負担するのが原則か',
      text: '民法では、弁済の費用は原則として支払う側（債務者）の負担とされています（民法485条）。先方負担は、当事者の取り決めや商慣行によるものです。SAPの設定を考える前に、取引先ごとにどちらの取り決めかを営業・経理が把握しているかを確認しておきます。',
    },

    { type: 'h', text: '入金側：差額を「どこまで自動で落とすか」を決める' },
    {
      type: 'p',
      text: '請求10万円に99,560円が入金されたとき、差額の440円をどう扱うかは次の3通りです。',
    },
    {
      type: 'table',
      caption: '入金差額の扱い方',
      stack: true,
      headers: ['扱い', '何が起きるか', '向いているケース'],
      rows: [
        ['許容差異の範囲内で自動処理', '消込のときに、差額が自動で費用などの勘定に転記され、請求は全額消し込まれる', '手数料の差し引きが決まっている取引先'],
        ['理由コードを付けて手動で処理', '担当者が消込画面で差額に「振込手数料」の理由コードを付け、決まった勘定に転記する', '金額がまちまちで、人が確かめてから落としたいとき'],
        ['残額処理・一部入金', '差額を未決済の明細として残し、得意先に請求するか、あとで判断する', '手数料ではない入金不足（請求の誤り、支払漏れ）'],
      ],
    },

    { type: 'h', text: '許容差異（OBA3）で自動処理する' },
    {
      type: 'p',
      text: '許容差異は、「この金額（または割合）までの差額なら、消込のときに自動で処理してよい」という上限です。得意先の許容差異は OBA3 で許容差異グループごとに設定し、得意先マスタに許容差異グループを割り当てます。差額を転記する勘定は OBXL で設定します。',
    },
    {
      type: 'p',
      text: '先方負担の取引先を1つの許容差異グループにまとめ、上限をその会社で想定する手数料の最大額に合わせる、というのがよくある設計です。上限を大きくしすぎると、手数料ではない入金不足まで自動で落ちてしまうので注意します。',
    },
    {
      type: 'note',
      variant: 'warn',
      title: '全得意先の上限を一律に上げない',
      text: '「手数料のたびに手作業になるのが面倒だから」と、すべての得意先の許容差異を上げると、請求の誤りや支払漏れまで費用として処理されてしまいます。先方負担の取り決めがある得意先だけを別のグループにする、上限は円の金額で小さく持つ、といった形で範囲を絞ります。',
    },
    {
      type: 'p',
      text: '許容差異は、手動の消込（F-28など）だけでなく、自動消込（F.13 の許容差異を考慮するオプション）や、銀行の入金明細を取り込んで消し込む処理でも使われます。入金消込を自動化する会社ほど、許容差異の設計が効いてきます。',
    },

    { type: 'h', text: '理由コード（OBBE）で手数料を区別する' },
    {
      type: 'p',
      text: '理由コードは、入金差額の理由を区別するためのコードです。OBBE で「振込手数料」などの理由コードを作り、OBXL で理由コードごとに転記先の勘定を決めておくと、消込画面で理由コードを選ぶだけで、差額が手数料の勘定に転記されます。',
    },
    {
      type: 'p',
      text: '理由コードを使っておくと、あとで「今月、手数料として落とした差額はいくらか」を集計しやすくなります。許容差異で自動処理するときも、どの理由コード・どの勘定に転記されるかを決めておくと、ほかの差額（端数など）と手数料を分けて見られます。',
    },
    {
      type: 'note',
      variant: 'tip',
      title: '消費税をどう扱うかを先に決める',
      text: '差し引かれた手数料を、売上の値引き（売上の減額）として扱うか、支払手数料（費用）として扱うかで、使う勘定と税コードが変わります。インボイス制度のもとでの扱いは会社の方針と税理士・経理の判断になるので、設定の前に決めてもらいます。少額の差額に税コードが付いて税の明細ができる動きもあるので、テストで仕訳の形を確かめておきます。',
    },

    { type: 'h', text: '支払側：手数料を差し引いて払う（日本向けの機能）' },
    {
      type: 'p',
      text: '自社が支払う側で、仕入先と先方負担の取り決めがある場合は、支払額から手数料を差し引いて振り込みます。SAPには、自動支払（F110）で日本の国内振込を行うときに、振込手数料を計算して転記する日本向けの機能があります。',
    },
    {
      type: 'table',
      caption: '日本向けの国内振込で使う主な設定（英語の設定画面名）',
      stack: true,
      headers: ['設定', '何を決めるか'],
      rows: [
        ['支払方法 T（振込）', '日本の国内振込に使う支払方法。標準で用意されている'],
        ['Define Bank Charges for Japan', '振込手数料の金額表。振込額の帯や、同じ銀行かどうかで手数料が変わるのを表にする'],
        ['Define Accounts for Bank Charges (Japan)', '手数料を転記する勘定'],
        ['Define Bank Group / Branch Group for Merged Banks (Japan)', '合併した銀行・支店を同じ銀行として扱うためのグループ'],
      ],
    },
    {
      type: 'p',
      text: '支払を実行すると、仕入先に払う金額、振込手数料、手数料にかかる消費税がそれぞれの勘定に転記され、全銀協の形式の振込データが作られます。手数料を自社が負担するか、仕入先が負担するかによって、作られる伝票が変わります。先方負担なら、仕入先への支払額が手数料の分だけ少なくなります。',
    },
    {
      type: 'note',
      variant: 'info',
      title: '手数料の金額表は、銀行の料金改定のたびに見直す',
      text: '振込手数料は銀行の料金改定で変わります。金額表が古いままだと、差し引く金額が実際の手数料とずれ、仕入先から「差し引きすぎ」と言われる原因になります。誰がいつ見直すかを、運用の手順に入れておきます。',
    },

    { type: 'h', text: '導入プロジェクトで決めておくこと' },
    {
      type: 'table',
      stack: true,
      headers: ['決めること', '例'],
      rows: [
        ['先方負担の取引先をどう管理するか', '得意先は先方負担用の許容差異グループに、仕入先は手数料の負担区分を持たせる'],
        ['入金差額の自動処理の上限', '先方負担の得意先だけ、1,000円まで自動で手数料として処理する'],
        ['理由コードと転記先', '「振込手数料」「端数」「値引き」などを分け、勘定を決める'],
        ['手数料の消費税の扱い', '売上の値引きか、支払手数料か。税コードをどれにするか'],
        ['上限を超えた差額の扱い', '残額処理で未決済として残し、営業が得意先に確認する'],
        ['手数料の金額表のメンテナンス', '銀行の料金改定のたびに経理が更新する'],
      ],
    },

    { type: 'h', text: 'まとめ' },
    {
      type: 'table',
      stack: true,
      headers: ['場面', '使う仕組み'],
      rows: [
        ['手数料を引かれて入金された', '許容差異（OBA3）で自動処理、または理由コード（OBBE）を付けて手動で処理'],
        ['手数料以外の入金不足', '残額処理・一部入金で残し、得意先に確認する'],
        ['先方負担の仕入先に支払う', '日本向けの国内振込（支払方法 T）で手数料を計算し、差し引いて支払う'],
        ['手数料の勘定', 'OBXL（入金差額）と、日本向けの手数料の勘定設定で決める'],
      ],
    },
    {
      type: 'links',
      title: 'あわせて読みたい',
      items: [
        { href: '/articles/auto-clearing-f13', label: '自動消込（F.13）で消し込まれない原因', text: '差額があるグループが消し込まれない理由と、一部入金・残額処理の違い' },
        { href: '/articles/f110-payment-medium', label: 'F110で支払データやDMEファイルが出ないときの確認順序', text: '自動支払で振込データが作られる流れと、出ないときの調べ方' },
        { href: '/articles/sap-consumption-tax', label: 'SAPの税コードとは', text: '差額に付ける税コードを考えるときに' },
      ],
    },

    { type: 'h', text: 'この記事に出てきた名前' },
    {
      type: 'table',
      stack: true,
      headers: ['名前', '種類', '何のためのもの'],
      rows: [
        ['先方負担', '商慣行', '振込手数料を受け取る側が負担する取り決め。支払う側が手数料を差し引いて振り込む'],
        ['許容差異', '設定', '消込のときに自動で処理してよい差額の上限'],
        ['OBA3', '設定画面', '得意先・仕入先の許容差異グループを設定する'],
        ['OBBE', '設定画面', '入金差額の理由コードを設定する'],
        ['OBXL', '設定画面', '入金差額を転記する勘定を設定する（理由コードごとにも決められる）'],
        ['F-28', 'トランザクション', '入金を登録して、得意先の明細を消し込む'],
        ['F.13', 'トランザクション', '未決済明細を自動で消し込む'],
        ['F110', 'トランザクション', '自動支払。支払う明細を選んで、支払伝票と振込データを作る'],
        ['FBPM', 'トランザクション', '支払実行のあとで支払媒体（振込データ）を作る'],
        ['支払方法 T', '設定', '日本の国内振込に使う支払方法'],
        ['全銀協の形式', 'ファイル形式', '日本の銀行に振込を依頼するときのデータ形式'],
      ],
    },

    { type: 'h', text: '参考資料' },
    {
      type: 'links',
      title: 'SAP Help Portal（英語）',
      items: [
        { href: 'https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/26b08c9979fa435faafcf6033ca0cf93/7b6ad0531d8b4208e10000000a174cb4.html', label: 'Payments by Domestic Bank Transfer（Japan）', text: '日本の国内振込、振込手数料の計算と転記、関連する設定' },
      ],
    },
  ],
};
