import type { ColumnArticle } from './index';

/*
 * Sources checked on 2026-11-29:
 * - Search results for F5201 (SAP KBAs and SAP Community): the message means
 *   the period is closed in the posting period variant; check the variant
 *   assigned in OBY6, then the period and account-type ranges in OB52, and
 *   whether interval 1 is limited by authorization object F_BKPF_BUP. MMPV
 *   controls material postings separately from OB52. CJ88 can hit F5201 when
 *   the variant of another company code is involved.
 *
 * From general product knowledge, not re-read for this article (worded
 * plainly but kept to well-known behaviour): M7 053 and its wording, MMRV's
 * "allow posting to previous period", that MMPV moves one period forward
 * and is not meant to be run backwards, OKP1 period lock in CO, the Fiori
 * app Manage Posting Periods, and the account types in OB52.
 * The Japanese message texts are not quoted on purpose: the English texts
 * are given and the Japanese screen is described.
 */
export const postingPeriodError: ColumnArticle = {
  slug: 'posting-period-error',
  status: 'published',
  publishedAt: '2026-11-30',
  category: 'term',
  topic: 'system',
  cardTitle: '転記期間がオープンしていないエラー',
  title: 'SAPの「転記期間がオープンしていません」エラーの原因と対処｜OB52・MMPV・OKP1の違い',
  summary:
    '月初に「転記期間がオープンしていません」と言われて伝票が登録できない。原因は、会計（OB52）・在庫（MMPV）・管理会計（OKP1）の3つの期間のどれかが閉じていることです。メッセージから、どの期間を見ればいいかを見分ける方法をまとめました。',
  keywords: [
    '転記期間',
    'オープンしていません',
    'F5201',
    'M7053',
    'OB52',
    'MMPV',
    'MMRV',
    'OKP1',
    'OBY6',
    '期間オープン',
    '月次締め',
    'SAP エラー',
  ],
  related: [
    { label: '転記日付と伝票日付の違い', href: '/articles/document-date-posting-date' },
    { label: 'SAPのエラーを3種類に分ける', href: '/articles/sap-error-triage' },
    { label: '決算処理（FI）', href: '/fi/fi-closing' },
    { label: 'MMの月次処理', href: '/mm/mm-period-end' },
  ],
  body: [
    {
      type: 'p',
      text: '月初や決算のころに多い問い合わせが、「伝票を登録しようとしたら、転記期間がオープンしていないと言われた」というものです。SAPでは、会計・在庫・管理会計がそれぞれ別に「転記してよい期間」を持っていて、そのどれかが閉じていると転記が止まります。',
    },
    {
      type: 'p',
      text: 'この記事では、メッセージからどの期間が閉じているかを見分け、どこを確認すればよいかをまとめます。期間を開けるかどうかは経理の判断なので、システム担当がするのは「どこが閉じているか」を正確に伝えるところまでです。',
    },

    { type: 'h', text: '転記期間は3か所にある' },
    {
      type: 'table',
      caption: '転記できる期間を決めている場所',
      stack: true,
      headers: ['対象', '設定・トランザクション', '止まる処理の例'],
      rows: [
        ['会計（FI）', 'OB52（転記期間の開け閉め）', '仕訳の入力、請求書照合、SDの請求、資産の転記など、会計伝票を作るすべての処理'],
        ['在庫（MM）', 'MMPV（在庫の期間を次に進める）、MMRV（前の期間への転記を許すか）', '入庫・出庫・在庫移動など、品目の在庫を動かす処理'],
        ['管理会計（CO）', 'OKP1（期間ロック）', '配賦・分配、決済、原価センタ間の振替など、CO の業務'],
      ],
    },
    {
      type: 'p',
      text: '例えば入庫（MIGO）は、在庫の期間（MMPV）と、会計の期間（OB52）の両方が開いていないと転記できません。請求書照合（MIRO）は在庫を動かさないので、会計の期間だけを見ます。どのメッセージが出たかで、どちらが閉じているかがわかります。',
    },

    { type: 'h', text: 'メッセージで見分ける' },
    {
      type: 'table',
      caption: '主なメッセージと確認する場所',
      stack: true,
      headers: ['メッセージ（英語の画面）', 'メッセージ番号', '閉じている期間', '確認する場所'],
      rows: [
        ['Posting period 011 2026 is not open', 'F5 201', '会計（FI）', 'OB52'],
        ['Posting only possible in periods 2026/11 and 2026/10 in company code 1000', 'M7 053', '在庫（MM）', 'MMPV・MMRV（現在の期間は MMRV で照会できる）'],
        ['Business transaction ... is locked in period ...', '（COのメッセージ）', '管理会計（CO）', 'OKP1'],
      ],
    },
    {
      type: 'p',
      text: '日本語の画面でも、メッセージ番号は同じです。メッセージをダブルクリックすると詳細とメッセージ番号が出るので、問い合わせを受けたら、まずメッセージ番号を聞くか画面を送ってもらうのが早道です。',
    },
    {
      type: 'note',
      variant: 'info',
      title: '期間の「011」は会計年度の期間',
      text: 'メッセージの期間は、カレンダーの月ではなく会計年度の期間です。4月始まりの会社なら、期間001が4月、期間011は翌年2月になります。「11月なのに011が閉じていると言われた」という場合、会計年度の期間とカレンダーの月を取り違えていることがあります。',
    },

    { type: 'h', text: '会計の期間（OB52）を確認する' },
    {
      type: 'p',
      text: 'OB52 では、転記期間バリアント（期間の開け閉めをまとめた単位）ごとに、勘定タイプと勘定の範囲を指定して、開いている期間を決めます。会社コードとバリアントの対応は OBY6 で設定されているので、まず会社コードがどのバリアントを使っているかを確認します。',
    },
    {
      type: 'table',
      caption: 'OB52 の行の勘定タイプ',
      stack: true,
      headers: ['勘定タイプ', '対象', '注意'],
      rows: [
        ['+', 'すべての勘定（必須の行）', 'ここが閉じていると、ほかの行が開いていても転記できない'],
        ['A', '固定資産', '資産の取得・減価償却など'],
        ['D', '得意先', '売掛金の明細'],
        ['K', '仕入先', '買掛金の明細'],
        ['M', '品目', '在庫の移動で作られる会計明細'],
        ['S', '総勘定元帳の勘定', '勘定コードの範囲を指定して、一部の勘定だけ開けることもできる'],
      ],
    },
    {
      type: 'p',
      text: '1つの伝票には、得意先・仕入先・総勘定元帳など複数の勘定タイプの明細が入ります。伝票のすべての明細について、「+」の行と、その明細の勘定タイプの行の両方で期間が開いている必要があります。仕訳は通るのに、仕入先の明細を含む伝票だけ止まる、という場合は K の行を見ます。',
    },
    {
      type: 'p',
      text: '各行には期間の範囲が2つあります。範囲1には権限グループを指定でき、権限オブジェクト F_BKPF_BUP の権限を持つユーザーだけがその範囲に転記できます。決算整理の期間を経理の一部の人だけに開けたい、というときに使う仕組みです。',
    },
    {
      type: 'note',
      variant: 'warn',
      title: '「期間は開いているのに止まる」ときの確認点',
      text: 'OB52 で開いているように見えても止まる場合は、①会社コードに割り当てたバリアント（OBY6）と、見ているバリアントが同じか ②範囲1に権限グループが付いていて、そのユーザーに権限がないのではないか ③勘定の範囲から、転記したい勘定コードが外れていないか、を確認します。決済（CJ88など）で別の会社コードの伝票ができるときは、相手の会社コードの期間も見ます。',
    },
    {
      type: 'p',
      text: 'S/4HANAでは、Fiori アプリの Manage Posting Periods（転記期間の管理）からも開け閉めができます。中身は OB52 と同じ設定なので、確認する観点は変わりません。',
    },

    { type: 'h', text: '在庫の期間（MMPV・MMRV）を確認する' },
    {
      type: 'p',
      text: '在庫の期間は、会社コードごとに「現在の期間」が1つだけ決まっていて、在庫の移動はその期間と、直前の期間にしか転記できません。月が変わったら MMPV で現在の期間を次の期間に進めます。MMPV を流し忘れると、新しい月の日付で入庫しようとしたときに M7 053 が出ます。',
    },
    {
      type: 'table',
      caption: 'M7 053 が出たときの見方',
      stack: true,
      headers: ['状況', '原因', '対応の例'],
      rows: [
        ['新しい月の日付で入庫できない', 'MMPV で期間を進めていない', 'MMPV を実行する（多くの会社は月初のジョブで自動化している）'],
        ['先月の日付で入庫できない', 'MMRV の設定で前の期間への転記を許していない', '経理と相談し、MMRV の設定を確認する'],
        ['2か月前の日付で入庫したい', '在庫は現在と直前の期間にしか転記できない', '転記日付を開いている期間に変える。期間を戻す運用は原則しない'],
      ],
    },
    {
      type: 'note',
      variant: 'warn',
      title: 'MMPV は戻せない前提で考える',
      text: 'MMPV は期間を1つずつ先に進める処理で、元の期間に戻すことは想定されていません。テスト環境で期間を進めすぎると、そのあとのテストの日付を合わせ直すのが大変になります。本番でも、実行するのは決まった担当者・決まったタイミングにしておきます。',
    },

    { type: 'h', text: '管理会計の期間（OKP1）を確認する' },
    {
      type: 'p',
      text: 'CO では、OKP1 で管理領域・会計年度・バージョンごとに、業務の種類（実績の配賦、決済など）ごとに期間をロックできます。月次の配賦や決済を終えたあとに、その期間の CO の転記を止めるために使います。FI の期間が開いていても、CO の期間ロックがかかっていると、配賦や決済、原価センタの振替などが止まります。',
    },
    {
      type: 'p',
      text: 'CO の期間ロックは「どの業務を止めるか」を細かく選べるので、決済だけは止めて、別の業務は通す、という設定もできます。エラーに出た業務の名前（RKU1 などの業務トランザクション）を見て、OKP1 でその業務の行を確認します。',
    },

    { type: 'h', text: '期間を開ける前に確認すること' },
    {
      type: 'p',
      text: '閉じた期間を開けるのは簡単ですが、締めたあとの数字が変わることになります。期間を開ける依頼が来たら、次の点を経理と確認します。',
    },
    {
      type: 'list',
      items: [
        '本当にその期間で転記する必要があるか。転記日付を当月にして処理できないか',
        '開けるのは、どの勘定タイプ・どの勘定の範囲か。全部開ける必要があるか',
        'いつ閉じるか。開けたままにしないよう、閉じる担当者と時刻を決める',
        '決算の数字（報告済みの月次など）に影響しないか',
      ],
    },

    { type: 'h', text: 'まとめ' },
    {
      type: 'table',
      stack: true,
      headers: ['メッセージ', 'すること'],
      rows: [
        ['F5 201', 'OBY6 でバリアントを確認し、OB52 で「+」と該当の勘定タイプの行を見る'],
        ['M7 053', 'MMRV で現在の期間を確認し、MMPV の実行漏れや前の期間への転記の設定を見る'],
        ['CO の期間ロック', 'OKP1 で、エラーに出た業務の行を見る'],
        ['開いているのに止まる', 'バリアントの取り違え、範囲1の権限、勘定の範囲を確認する'],
      ],
    },
    {
      type: 'links',
      title: 'あわせて読みたい',
      items: [
        { href: '/articles/document-date-posting-date', label: '転記日付と伝票日付の違い', text: 'どの日付が期間を決めるのか' },
        { href: '/articles/fb08-fbra-reversal', label: 'SAPで伝票取消できない原因と対処法', text: '取消伝票の期間が閉じているときの考え方' },
        { href: '/articles/sap-error-triage', label: 'SAPのエラーを3種類に分ける', text: '設定不足・データ不足・権限不足に分けて原因を探す' },
      ],
    },

    { type: 'h', text: 'この記事に出てきた名前' },
    {
      type: 'table',
      stack: true,
      headers: ['名前', '種類', '何のためのもの'],
      rows: [
        ['OB52', '設定画面', '会計の転記期間を、勘定タイプと勘定の範囲ごとに開け閉めする'],
        ['OBY6', '設定画面', '会社コードの設定。転記期間バリアントの割当もここで見る'],
        ['転記期間バリアント', '設定', '期間の開け閉めをまとめた単位。複数の会社コードで共有できる'],
        ['F_BKPF_BUP', '権限オブジェクト', 'OB52 の範囲1に付けた権限グループに転記できるかを決める'],
        ['MMPV', 'トランザクション', '在庫の現在の期間を次の期間に進める'],
        ['MMRV', 'トランザクション', '在庫の現在の期間を照会し、前の期間への転記を許すかを設定する'],
        ['OKP1', 'トランザクション', 'CO の期間ロック。業務の種類ごとに期間を止める'],
        ['F5 201 / M7 053', 'メッセージ番号', '会計の期間が閉じている（F5 201）、在庫の期間外（M7 053）'],
        ['Manage Posting Periods', 'Fiori アプリ', 'S/4HANA で会計の転記期間を開け閉めする'],
      ],
    },
  ],
};
