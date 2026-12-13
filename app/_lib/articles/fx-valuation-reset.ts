import type { ColumnArticle } from './index';

/*
 * Drafted 2026-12-08. Sources checked:
 * - SAP Learning, "Configuring the Financial Closing in SAP S/4HANA" >
 *   "Managing the Foreign Currency Valuation" (read 2026-12-08): FAGL_FCV
 *   valuates open items and foreign-currency balance sheet accounts; the
 *   valuation document is reversed automatically by the same program on the
 *   first day of the next month (another posting date can be set); later
 *   valuations and clearing are based on the original posting. Not reversing
 *   needs the delta posting logic ("in certain countries you are not allowed
 *   to reverse year-end valuation postings"): Customizing > Financial
 *   Accounting > General Ledger Accounting > Periodic Processing > Valuate >
 *   Activate Delta Logic (view V_FAGL_FCV_DELTA). With delta logic only one
 *   document is posted, nothing is posted if the rate is unchanged, later
 *   runs post only the difference to the previous valuation, differences are
 *   kept in FAGL_BSBW_HISTRY; at clearing the realized difference is
 *   corrected in the next valuation run (dated at that run unless the
 *   "clearing date as reversal date" indicator is set, which can fail if
 *   the period is closed). Valuation methods: Lowest Value Principle /
 *   Always Valuate etc., document type, exchange rate type. Valuation is
 *   posted to an adjustment account on the same balance sheet line as the
 *   reconciliation account. Balance valuation can be rerun with the same
 *   selection; new postings since the last run are valuated.
 * - SAP KBA 3127556 (summary only): advanced valuation uses only delta logic.
 *   Not used in the text (Public Cloud / advanced valuation specific).
 * - Japanese tax: Corporation Tax Act Enforcement Order art. 122-8(1): the
 *   translation difference included under art. 61-9(2) is reversed in the
 *   next business year (i.e. 洗替). Accounting-standard side not confirmed
 *   in a primary source, so the page says to decide with accounting/auditors
 *   instead of claiming both are allowed.
 * Not confirmed: Japanese UI labels for the Customizing nodes (English names
 * are given), Japanese wording of the FAGL_FCV tabs.
 */
export const fxValuationReset: ColumnArticle = {
  slug: 'fx-valuation-reset',
  status: 'published',
  publishedAt: '2026-12-13',
  category: 'compare',
  topic: 'fico',
  cardTitle: '外貨評価の洗替と切放の違い（SAP FAGL_FCV）',
  title: '外貨評価の洗替と切放の違い｜SAPのFAGL_FCVでの戻し入れとデルタロジック',
  summary:
    '外貨評価の洗替（あらいがえ）は翌期首に評価差額を戻す方法、切放（きりはなし）は戻さずに次の評価の基準にする方法です。違いを数字の例で確かめ、SAPのFAGL_FCVでそれぞれがどう動くか（翌日の自動戻しとデルタロジック）、税務との関係、よくあるつまずきを整理しました。',
  keywords: [
    '外貨評価',
    '洗替',
    '切放',
    '洗替法',
    '切放法',
    '為替差損益',
    'FAGL_FCV',
    'デルタロジック',
    '期末換算',
    'SAP',
  ],
  related: [
    { label: '外貨の換算と評価', href: '/fi/fi-fx-valuation' },
    { label: '決算の流れ', href: '/fi/fi-closing' },
    { label: '転記期間エラーの直し方', href: '/articles/posting-period-error' },
  ],
  body: [
    {
      type: 'p',
      text: '決算で外貨建ての売掛金や買掛金を期末のレートで評価し直すと、為替差損益が出ます。この評価差額を翌期首に戻すのが洗替（あらいがえ）、戻さずにそのまま次の評価の基準にするのが切放（きりはなし）です。',
    },
    {
      type: 'p',
      text: 'この記事では、2つの違いを数字の例で確かめたうえで、SAPの外貨評価のプログラム（FAGL_FCV）でそれぞれがどう動くかを説明します。最後に、税務との関係と、決算でよくあるつまずきをまとめます。',
    },

    { type: 'h', text: '一言でいうと、戻すか、戻さないか' },
    {
      type: 'table',
      caption: '洗替と切放の違い',
      stack: true,
      headers: ['', '洗替（あらいがえ）', '切放（きりはなし）'],
      rows: [
        ['翌期首の処理', '評価差額を反対の仕訳で戻す', '何もしない'],
        ['次の評価の基準', '取引のときのレート（元の金額）', '前回評価したときのレート'],
        ['次の評価で出る差額', '元の金額との差額を、あらためて全額計上する', '前回の評価との差だけを計上する'],
        ['SAPでの動き', 'FAGL_FCVの標準の動き。翌日に自動で戻す', 'デルタロジック（差分だけ転記する仕組み）を有効にする'],
      ],
    },
    {
      type: 'p',
      text: 'どちらでも、期末の貸借対照表に載る金額（期末のレートで換算した金額）は同じです。違うのは、期をまたいだときの損益の出方と、伝票の数です。',
    },

    { type: 'h', text: '数字の例で比べる' },
    {
      type: 'p',
      text: '1,000ドルの売掛金を、1ドル150円のときに計上したとします。帳簿の金額は150,000円です。期末のレートは1ドル155円、翌期に入金されたときのレートは1ドル152円でした。',
    },
    {
      type: 'table',
      caption: '1,000ドルの売掛金（計上時150円、期末155円、入金時152円）',
      stack: true,
      headers: ['時点', '洗替', '切放'],
      rows: [
        ['期末の評価', '評価益5,000円（155円−150円）', '評価益5,000円（155円−150円）'],
        ['翌期首', '評価益5,000円を戻す（評価損5,000円）', '何もしない'],
        ['入金時', '為替差益2,000円（152円−150円）', '為替差損3,000円（152円−155円）'],
        ['翌期の損益の合計', '−5,000円＋2,000円＝−3,000円', '−3,000円'],
      ],
    },
    {
      type: 'p',
      text: '翌期の損益の合計は、どちらも3,000円の損です。ただし、洗替では「戻しの5,000円の損」と「入金時の2,000円の益」に分かれて見え、切放では「入金時の3,000円の損」として1回で見えます。入金時の為替差損益を見たときに、計上時のレートと比べた差なのか、期末のレートと比べた差なのかが、2つの方法で違うということです。',
    },
    {
      type: 'note',
      variant: 'info',
      title: '月次で評価する会社では、毎月この差が出る',
      text: '期末だけでなく毎月末に外貨評価をする会社も多くあります。洗替なら毎月、評価して翌月初に戻すことを繰り返します。切放なら毎月、前月の評価との差だけを計上します。',
    },

    { type: 'h', text: 'SAPのFAGL_FCVでの洗替：翌日に自動で戻す' },
    {
      type: 'p',
      text: 'SAPの外貨評価は、FAGL_FCV（外貨評価のプログラム）で行います。外貨建ての未決済明細（売掛金・買掛金など）と、外貨で管理している貸借対照表の勘定（外貨預金など）の両方を評価できます。',
    },
    {
      type: 'p',
      text: 'FAGL_FCVの標準の動きは洗替です。評価の伝票は評価日（キー日付）で転記され、翌日の日付で同じプログラムが自動で取り消します。月末に評価すれば、翌月1日に戻しの伝票が入ります。戻しの日付は別の日に指定することもできます。次の評価や入金の消込は、元の金額（計上したときのレート）を基準に計算されます。',
    },
    {
      type: 'table',
      caption: 'FAGL_FCVの洗替で入る伝票（売掛金の例）',
      stack: true,
      headers: ['日付', '伝票', '仕訳のイメージ'],
      rows: [
        ['月末（評価日）', '評価の伝票', '借方：評価調整勘定 5,000円／貸方：為替評価益 5,000円'],
        ['翌月1日', '戻しの伝票（自動）', '借方：為替評価益 5,000円／貸方：評価調整勘定 5,000円'],
      ],
    },
    {
      type: 'p',
      text: '売掛金そのものの勘定（統制勘定）には、直接転記できません。そのため、評価の差額は評価調整勘定（貸借対照表で売掛金と同じ行に表示する勘定）に転記されます。どの勘定に転記するかは、外貨評価の自動転記の設定（Prepare Automatic Postings for Foreign Currency Valuation）で決めます。',
    },

    { type: 'h', text: 'SAPのFAGL_FCVでの切放：デルタロジックを有効にする' },
    {
      type: 'p',
      text: '評価の伝票を戻さずに運用したい場合は、デルタロジック（Delta Posting Logic）を使います。国によっては、期末の外貨評価を翌期に戻すことが認められていないため、そのための仕組みとして用意されています。',
    },
    {
      type: 'list',
      items: [
        '設定はカスタマイズの「Financial Accounting → General Ledger Accounting → Periodic Processing → Valuate → Activate Delta Logic」で、評価エリアごとに有効にする',
        '有効にした評価エリアでは、戻しの伝票は作られず、評価の伝票が1つだけ転記される',
        'レートが変わらなければ、次の評価では何も転記されない。レートが変わったときは、前回の評価との差だけが転記される',
        '過去の評価差額は、テーブルFAGL_BSBW_HISTRYに記録される',
      ],
    },
    {
      type: 'p',
      text: 'デルタロジックでは、入金や支払で明細を消し込んだときの扱いに注意が必要です。消込の時点では、計上したときのレートとの差が為替差損益として転記されます。そのあと、次の外貨評価を実行したときに、記録されている評価差額をもとに正しい実現差損益に直す伝票が入ります。この直しの伝票は、通常は評価を実行した日（多くは月末）の日付になります。',
    },
    {
      type: 'note',
      variant: 'warn',
      title: '直しの伝票を消込日にしたいとき',
      text: 'デルタロジックには、直しの伝票の日付を消込日にする指定もあります。ただ、消込日の期間がすでに閉じていると転記できず、エラーになります。必要なときだけ使い、使う場合は期間の開け閉めの運用とあわせて決めておきます。',
    },
    {
      type: 'note',
      variant: 'info',
      title: '評価エリアと評価方法',
      text: 'FAGL_FCVを実行するには、評価エリア（Valuation Area）と、それに割り当てる評価方法（Valuation Method）が必要です。評価方法では、低価法（評価損だけを計上する）か、常に評価する（評価益も損も計上する）か、使うレートタイプ、伝票タイプなどを決めます。日本で期末のレートに換算し直す運用なら、評価益も損も計上する方法を選ぶのが一般的です。',
    },

    { type: 'h', text: '税務と会計の方針' },
    {
      type: 'p',
      text: '法人税では、期末時換算法（期末のレートで換算し直す方法）で益金や損金に入れた換算差額は、翌事業年度に反対の向きで益金や損金に入れることになっています（法人税法施行令第122条の8）。つまり、税務上は洗替の考え方です。',
    },
    {
      type: 'p',
      text: '帳簿をどちらの方法で付けるかは、会社の会計方針として、経理部門と監査法人が決めるものです。帳簿を切放で付ける場合は、税務との差をどう調整するかもあわせて確認しておく必要があります。SAPの設定は、その方針が決まってから合わせるもので、コンサルや保守の担当者が先に決めるものではありません。',
    },
    {
      type: 'note',
      variant: 'tip',
      title: '海外子会社では、その国のルールを確かめる',
      text: '海外の子会社をSAPに載せるときは、日本と同じ洗替でよいとは限りません。戻し入れが認められない国もあるため、デルタロジックを使う評価エリアを分けることがあります。親会社の連結用の評価と、現地の法定の評価で方法が違う場合は、評価エリアを分けて会計基準に割り当てます。',
    },

    { type: 'h', text: 'よくあるつまずき' },
    {
      type: 'table',
      caption: '外貨評価でよくあるつまずきと確認すること',
      stack: true,
      headers: ['起きること', '原因として多いもの', '確認すること'],
      rows: [
        [
          '翌月初の戻しの伝票が入らない',
          '翌月の転記期間が開いていない',
          '評価を実行する前に、翌月の期間が開いているか（OB52）',
        ],
        [
          '評価差額が毎月積み上がっていく',
          '戻しの伝票が転記されていない、または評価エリアの設定が想定と違う（デルタロジックが有効になっているなど）',
          '前月の評価伝票に対して戻しの伝票があるか、評価エリアの設定',
        ],
        [
          '入金時の為替差損益が、想定と違う金額になる',
          '洗替か切放かによって、比べる基準のレートが違う',
          '計上時のレートとの差か、前回評価のレートとの差か',
        ],
        [
          '同じ明細を二重に評価してしまった',
          '同じ条件で評価を再実行した',
          'FAGL_FCVのリセット（評価の取消）で戻してから実行し直す',
        ],
      ],
    },
    {
      type: 'p',
      text: '一番多いのは、翌月の期間が開いていないために戻しの伝票が作られないケースです。月末の評価を実行する前に、翌月の期間が開いているかを確認する手順を、決算の作業一覧に入れておくと防げます。期間の開け方は別の記事でまとめています。',
    },
    {
      type: 'link',
      href: '/articles/posting-period-error',
      label: '転記期間エラーの直し方',
      text: 'OB52で期間を開く手順と、期間が閉じているときのエラー',
    },
    {
      type: 'note',
      variant: 'tip',
      title: '導入時のテストは翌月の戻しまで',
      text: '外貨評価のテストは、評価の伝票が正しく入ったところで終わりにしがちです。洗替なら翌月1日の戻しの伝票まで、切放なら翌月の評価で差分だけが入ることと、消込のあとの直しの伝票まで確認します。',
    },

    { type: 'h', text: 'この記事に出てきた名前' },
    {
      type: 'table',
      stack: true,
      headers: ['名前', '種類', '何のためのもの'],
      rows: [
        ['FAGL_FCV', 'プログラム（Tコード）', '外貨建ての未決済明細と、外貨の勘定残高を評価する'],
        ['洗替（あらいがえ）', '方法', '評価差額を翌期首に戻し、次は元の金額から評価し直す'],
        ['切放（きりはなし）', '方法', '評価差額を戻さず、次は前回評価した金額を基準にする'],
        ['デルタロジック', '設定', 'SAPで、評価の伝票を戻さず、前回との差分だけを転記する仕組み'],
        ['評価エリア（Valuation Area）', '設定', '外貨評価の結果を記録する区分。会計基準ごとに分けられる'],
        ['評価方法（Valuation Method）', '設定', '低価法か常に評価するか、レートタイプ、伝票タイプなどを決める'],
        ['評価調整勘定', '勘定', '評価差額の相手勘定。貸借対照表で元の勘定と同じ行に表示する'],
        ['統制勘定', '勘定', '得意先や仕入先の明細を、総勘定元帳でまとめて持つ勘定。直接は転記できない'],
        ['FAGL_BSBW_HISTRY', 'テーブル', 'デルタロジックで、過去の評価差額を記録する'],
        ['OB52', 'Tコード', '転記期間を開け閉めする'],
      ],
    },
  ],
};
