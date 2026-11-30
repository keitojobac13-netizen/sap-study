import type { ColumnArticle } from './index';

/*
 * Sources checked on 2026-11-29 (SAP Help Portal, SAP S/4HANA, read in a browser):
 * - GR/IR Clearing Account (651d8af3ea974ad1a4d74449122c620e/f47fd1538cdf4608e10000000a174cb4):
 *   items for the same PO and PO item are updated but not cleared
 *   automatically; F.13 / F.13E clear them by PO number and item when they
 *   net to zero. Manual postings are allowed, manual clearing is not; use
 *   MR11. Credit balance = received not invoiced, debit = invoiced not
 *   received. The regrouping program builds batch input postings per company
 *   code, GR/IR account, reconciliation account and business area, reversed
 *   on the reversal date given in the run.
 * - Regrouping the GR/IR Clearing Account (b152d7531a4d424de10000000a174cb4):
 *   General Ledger > Periodic processing > Closing > Regroup GR/IR clearing.
 * - GR/IR Clearing Account Maintenance (af9ef57f504840d2b81be8667206d485/d95eb6531de6b64ce10000000a174cb4):
 *   a quantity variance leaves a balance; MR11 posts the offset to stock for
 *   moving average price (as far as stock covers it, the rest to price
 *   difference) and to price difference for standard price.
 * - Search results also list the Fiori apps Reconcile GR/IR Accounts and
 *   Monitor GR/IR Account Reconciliation.
 *
 * Not taken from those pages (general practice, worded as such): MB5S, MR11SHOW,
 * the foreign-currency remark, and how Japanese companies present the
 * regrouped amounts.
 */
export const grIrBalance: ColumnArticle = {
  slug: 'gr-ir-balance',
  status: 'published',
  publishedAt: '2026-11-30',
  category: 'term',
  topic: 'fico',
  cardTitle: 'GR/IR勘定に残高が残る原因',
  title: 'SAPのGR/IR勘定に残高が残る原因と整理の手順｜MB5S・MR11・決算の組替（F.19）',
  summary:
    '決算のたびに「GR/IR勘定の残高、これは何？」と聞かれる。残高の多くは入庫と請求のタイミングのずれですが、数量差や消込漏れが混ざっていると残り続けます。原因の見分け方と、MR11・F.19での整理の仕方をまとめました。',
  keywords: [
    'GR/IR',
    'GR/IR勘定',
    '入庫請求仮勘定',
    'MR11',
    'MB5S',
    'F.19',
    'F.13',
    'GR/IR 残高',
    'GR/IR 組替',
    '入庫済未請求',
    'SAP 決算',
  ],
  related: [
    { label: '入庫と請求書照合（MM）', href: '/mm/goods-receipt-invoice' },
    { label: 'MMの月次処理', href: '/mm/mm-period-end' },
    { label: '決算処理（FI）', href: '/fi/fi-closing' },
    { label: '自動消込（F.13）で消し込まれない原因', href: '/articles/auto-clearing-f13' },
  ],
  body: [
    {
      type: 'p',
      text: '購買の会計では、入庫（MIGO）と請求書照合（MIRO）のあいだに、GR/IR勘定（入庫請求仮勘定）という中間の勘定をはさみます。入庫と請求がそろえば相殺されるはずの勘定ですが、決算になると「この残高は何か」「いつ消えるのか」と経理から聞かれることがよくあります。',
    },
    {
      type: 'p',
      text: 'この記事では、GR/IR勘定に残高が残る原因を種類ごとに分け、どこを見れば見分けられるか、残ってはいけない残高をどう整理するかをまとめます。',
    },
    {
      type: 'note',
      variant: 'info',
      title: 'この記事で扱う範囲',
      text: 'GR/IR勘定の基本的な仕訳（入庫で貸方、請求書照合で借方）は、入庫と請求書照合のページで説明しています。この記事は、残高が残ったときの見分け方と整理の仕方に絞ります。',
    },

    { type: 'h', text: 'GR/IR勘定は発注明細ごとに相殺される' },
    {
      type: 'p',
      text: 'GR/IR勘定の明細は、発注番号と発注明細番号を持っています。同じ発注明細の入庫と請求が両方そろうと、その発注明細の合計がゼロになります。勘定全体の残高ではなく、発注明細ごとの残高で考えるのがポイントです。',
    },
    {
      type: 'code',
      caption: '発注明細1つ分の流れ（10個×1万円）',
      code: '【入庫（MIGO）】\n（借）原材料在庫   100,000\n        （貸）GR/IR勘定   100,000\n\n【請求書照合（MIRO）】\n（借）GR/IR勘定   100,000\n        （貸）買掛金       100,000\n\n→ この発注明細のGR/IR残高はゼロ',
    },
    {
      type: 'p',
      text: '発注明細ごとの残高の向きを見ると、何が足りないかがわかります。',
    },
    {
      type: 'table',
      caption: '発注明細ごとの残高の向きと意味',
      stack: true,
      headers: ['残高', '意味', '足りないもの'],
      rows: [
        ['貸方残（マイナス）', '入庫したが、まだ請求が来ていない', '請求書照合'],
        ['借方残（プラス）', '請求は来たが、まだ入庫していない', '入庫'],
        ['ゼロ', '入庫と請求がそろっている', 'なし（未消込なら消込だけ）'],
      ],
    },
    {
      type: 'note',
      variant: 'warn',
      title: '残高がゼロでも、明細は自動では消えない',
      text: '発注明細の合計がゼロになっても、GR/IR勘定の明細は未決済のまま残ります。消し込むのは自動消込（F.13、元帳ごとに消し込むときは F.13E）で、発注番号と発注明細番号でグループに分け、合計がゼロのグループを消し込みます。GR/IR勘定は手動で転記はできますが、手動で消し込むことはできません。',
    },

    { type: 'h', text: '残高が残る原因は5つに分けられる' },
    {
      type: 'p',
      text: 'GR/IR勘定の残高は、すべてが問題というわけではありません。月末に入庫して翌月に請求が来るのは普通のことです。まず「時間がたてば消える残高」と「放っておいても消えない残高」を分けます。',
    },
    {
      type: 'table',
      caption: 'GR/IR勘定に残高が残る主な原因',
      stack: true,
      headers: ['原因', '何が起きているか', '放っておくと'],
      rows: [
        ['① 請求待ち', '入庫は済んだが、仕入先の請求書がまだ届いていない（貸方残）', '請求書照合で消える'],
        ['② 入庫待ち', '請求書が先に届いて照合したが、入庫がまだ（借方残）', '入庫で消える'],
        ['③ 数量差', '10個入庫して9個分の請求で終わった、など。入庫と請求の数量が合わないまま取引が終わっている', '消えない。MR11で整理する'],
        ['④ 消込していない', '発注明細の合計はゼロだが、自動消込を流していない。または流した条件に入っていない', '残高はゼロだが、明細が増え続ける'],
        ['⑤ 取消・返品のずれ', '入庫だけ取り消した、返品の入庫はしたが請求の取消（クレジットメモ）がない、など', '相手側の処理をするまで消えない'],
      ],
    },
    {
      type: 'p',
      text: '価格の差（発注単価と請求単価の違い）だけなら、GR/IR勘定には残りません。請求書照合のときに、GR/IR勘定は入庫と同じ金額で落とされ、価格の差は在庫や価格差異の勘定に入るからです。GR/IR勘定に残り続けるのは、主に数量が合わないケースです。',
    },
    {
      type: 'note',
      variant: 'info',
      title: '外貨の発注では国内通貨に差が出ることがある',
      text: '外貨建ての発注では、取引通貨ではゼロになっていても、入庫日と請求日の換算レートの違いから、国内通貨（円）の金額に差が残ることがあります。自動消込でどう扱うかは設定によるので、外貨の取引が多い会社では、テストで国内通貨の残り方を確かめておきます。',
    },

    { type: 'h', text: '原因を見分ける手順' },
    {
      type: 'list',
      ordered: true,
      items: [
        'MB5S（GR/IR残高の一覧）で、発注明細ごとの入庫数量・金額と請求数量・金額を出す。差がある発注明細だけに絞る',
        '差がある発注明細を、最後に動いた日で並べる。最終の入庫や請求から何か月もたっているものが、③⑤の候補になる',
        '発注の照会（ME23N）の発注履歴タブで、入庫・請求・取消の履歴を見る。数量差なのか、取消のずれなのかがわかる',
        '購買担当に「この発注はもう入庫・請求が来ないか」を確認する。来ないなら③として整理する',
        '残高がゼロの発注明細が多ければ④。自動消込のジョブと、対象の勘定・条件を確認する',
      ],
    },
    {
      type: 'p',
      text: 'S/4HANAでは、GR/IR勘定の照合を進めるための Fiori アプリ（Reconcile GR/IR Accounts、Monitor GR/IR Account Reconciliation）も用意されています。発注明細ごとの差を一覧にして、担当者のメモや処理状況を残せるので、件数が多い会社では MB5S の代わりに使うこともできます。',
    },
    {
      type: 'note',
      variant: 'tip',
      title: '購買と経理のどちらが見るか、先に決めておく',
      text: '残高の原因を確かめられるのは、発注の経緯を知っている購買担当です。経理だけで MB5S を見ても「来ない請求なのか、遅れている請求なのか」は判断できません。誰が、何か月たった残高を、いつ確認するかを運用として決めておくと、決算の前に慌てずに済みます。',
    },

    { type: 'h', text: '数量差はMR11で整理する' },
    {
      type: 'p',
      text: 'もう入庫も請求も来ないとわかった発注明細は、MR11（GR/IR勘定の整理）で残高を落とします。MR11は発注明細ごとに差額を計算し、GR/IR勘定の反対側を次のように転記します。',
    },
    {
      type: 'table',
      caption: 'MR11の相手勘定（品目の価格管理による）',
      stack: true,
      headers: ['品目の価格管理', '相手勘定', '理由'],
      rows: [
        ['移動平均価格（V）', '在庫勘定（在庫が足りない分は価格差異）', '入庫時の在庫金額が多すぎた（または少なすぎた）ので、在庫の金額を直す'],
        ['標準価格（S）', '価格差異勘定', '標準価格の品目は在庫金額を変えないので、差はすべて差異にする'],
        ['在庫を持たない購買（費用の勘定設定）', '会社の設定による', '原価センタなどに付けた費用の扱いを、導入時に決めておく'],
      ],
    },
    {
      type: 'p',
      text: '例えば、10個入庫して9個分の請求で取引が終わった場合、GR/IR勘定には1個分の貸方残が残ります。MR11で整理すると、この1個分を在庫（または価格差異）から差し引く仕訳が入り、GR/IR勘定の残高がなくなります。そのあと自動消込を流せば、明細も消し込まれます。',
    },
    {
      type: 'note',
      variant: 'warn',
      title: 'MR11は「もう来ない」と確かめてから',
      text: 'MR11で整理したあとに請求書が届くと、今度は逆向きの残高ができます。MR11は購買担当の確認を取ってから実行し、誤って整理したときは MR11SHOW（MR11の伝票の照会・取消）で取り消します。最終の動きから何か月たったら整理するか、という基準を決めておくのが一般的です。',
    },

    { type: 'h', text: '決算では残高を組み替えて表示する（F.19）' },
    {
      type: 'p',
      text: '月末のGR/IR勘定には、請求待ちの貸方残と、入庫待ちの借方残が混ざっています。そのまま貸借対照表に出すと、負債と資産が相殺された金額になってしまうので、決算日時点で残高を組み替えます。これを行うのが、GR/IR勘定の組替（F.19、英語のメニューでは Regroup GR/IR clearing）です。',
    },
    {
      type: 'table',
      caption: 'F.19 の組替の考え方',
      stack: true,
      headers: ['残高', '組替先のイメージ', '戻し'],
      rows: [
        ['貸方残（入庫済・未請求）', '未払金など、負債として表示する勘定', '指定した戻し日（多くは翌期首）に自動で逆仕訳'],
        ['借方残（請求済・未入庫）', '前渡金など、資産として表示する勘定', '同上'],
      ],
    },
    {
      type: 'p',
      text: 'F.19 は、会社コード・GR/IR勘定・統制勘定・事業領域ごとに組替の仕訳を作り、バッチインプット（あとでまとめて転記する仕組み）に入れます。組替先の勘定は、設定で GR/IR勘定ごとに決めておきます。組替は表示のための一時的な仕訳なので、戻し日に逆仕訳が入り、GR/IR勘定の明細そのものは消し込まれません。',
    },
    {
      type: 'note',
      variant: 'info',
      title: '組替前に③④を片づけておく',
      text: 'F.19 は残っている残高をそのまま組み替えます。数量差の残高や消し込み忘れが混ざったまま組み替えると、実態のない未払金や前渡金が貸借対照表に出ます。月次の決算手順では、MR11 と自動消込のあとに F.19 を流す順番にしておきます。組替先をどの勘定にするか（買掛金に含めるか、未払金にするか）は、会社の表示方針で決まります。',
    },

    { type: 'h', text: '導入プロジェクトで決めておくこと' },
    {
      type: 'table',
      stack: true,
      headers: ['決めること', '例'],
      rows: [
        ['自動消込（F.13）をいつ流すか', '毎晩のジョブ、少なくとも月次決算の前'],
        ['残高の確認を誰がするか', '購買担当が MB5S（または Fiori アプリ）で毎月確認し、経理に報告する'],
        ['MR11で整理する基準', '最終の入庫・請求から3か月動きがなく、購買担当が「もう来ない」と確認したもの'],
        ['MR11の差額を費用にするときの勘定', '在庫を持たない購買の差額をどの勘定・原価センタに付けるか'],
        ['組替（F.19）の組替先と戻し日', '貸方残は未払金、借方残は前渡金。戻し日は翌期首'],
        ['決算での順番', '自動消込 → MR11 → 自動消込 → F.19'],
      ],
    },

    { type: 'h', text: 'まとめ' },
    {
      type: 'table',
      stack: true,
      headers: ['状況', 'すること'],
      rows: [
        ['貸方残が最近のもの', '請求待ち。基本は待つ'],
        ['借方残が最近のもの', '入庫待ち。入庫漏れがないか購買に確認する'],
        ['何か月も動いていない差', '発注履歴を見て、数量差なら MR11、取消のずれなら相手側の処理'],
        ['残高ゼロの明細が多い', '自動消込（F.13）のジョブと条件を確認する'],
        ['決算日', '整理と消込のあと、F.19 で組み替える'],
      ],
    },
    {
      type: 'links',
      title: 'あわせて読みたい',
      items: [
        { href: '/mm/goods-receipt-invoice', label: '入庫と請求書照合', text: 'GR/IR勘定の基本的な仕訳と、請求書照合の流れ' },
        { href: '/articles/auto-clearing-f13', label: '自動消込（F.13）で消し込まれない原因', text: 'グループの残高がゼロにならない理由の考え方' },
        { href: '/articles/s4hana-table-flow', label: 'S/4HANAの主要テーブルを業務の流れで追う', text: '発注・入庫・請求・支払のテーブルのつながり' },
      ],
    },

    { type: 'h', text: 'この記事に出てきた名前' },
    {
      type: 'table',
      stack: true,
      headers: ['名前', '種類', '何のためのもの'],
      rows: [
        ['GR/IR勘定', '勘定', '入庫と請求書照合のあいだをつなぐ中間の勘定。入庫請求仮勘定とも呼ぶ'],
        ['MIGO', 'トランザクション', '入庫などの在庫移動を登録する'],
        ['MIRO', 'トランザクション', '仕入先の請求書を、発注・入庫と照らし合わせて登録する（請求書照合）'],
        ['MB5S', 'トランザクション', 'GR/IR勘定の残高を、発注明細ごとの入庫と請求の差として一覧にする'],
        ['ME23N', 'トランザクション', '発注を照会する。発注履歴タブで入庫・請求の履歴が見られる'],
        ['MR11', 'トランザクション', '入庫と請求の数量差で残ったGR/IR勘定の残高を整理する'],
        ['MR11SHOW', 'トランザクション', 'MR11で作った伝票を照会・取消する'],
        ['F.13 / F.13E', 'トランザクション', '未決済明細を自動で消し込む。F.13E は元帳ごとに消し込む'],
        ['F.19', 'トランザクション', '決算日時点のGR/IR勘定の残高を、未払金・前渡金などに組み替える'],
        ['移動平均価格・標準価格', '品目マスタの設定', '在庫の金額の決め方。MR11の相手勘定が変わる'],
      ],
    },

    { type: 'h', text: '参考資料' },
    {
      type: 'links',
      title: 'SAP Help Portal（英語）',
      items: [
        { href: 'https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/651d8af3ea974ad1a4d74449122c620e/f47fd1538cdf4608e10000000a174cb4.html', label: 'GR/IR Clearing Account', text: '発注明細ごとの相殺、自動消込、手動消込ができないこと、組替の考え方' },
        { href: 'https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/651d8af3ea974ad1a4d74449122c620e/b152d7531a4d424de10000000a174cb4.html', label: 'Regrouping the GR/IR Clearing Account', text: 'GR/IR勘定の組替の実行手順' },
        { href: 'https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/d95eb6531de6b64ce10000000a174cb4.html', label: 'GR/IR Clearing Account Maintenance', text: 'MR11の相手勘定（移動平均価格と標準価格の違い）' },
      ],
    },
  ],
};
