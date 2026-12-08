import type { ColumnArticle } from './index';
import { MYVISION_BLOCK, SAP_TENSHOKU_BLOCK } from '../sap-companies';

/*
 * Drafted 2026-12-08 from the site owner's answers: consulting work is
 * changing; AI is coming in around add-ons such as test automation; AI for
 * incoming-payment clearing is being tried but few cases are in real use.
 * The owner also pasted a longer view (no sharp drop after 2027; 2027-2030
 * is the second half of ECC→S/4; after ~2030 less "move off ECC" work and
 * more post-go-live improvement, global rollouts, S/4 upgrades, clean core /
 * BTP, data and analytics, AI built into processes, run and improve; skill
 * lists of falling / lasting / rising value). Facts in it were checked:
 * - Business Suite 7 (ECC) mainstream maintenance to 2027-12-31, optional
 *   extended maintenance 2028-2030 at +2 points on the maintenance basis:
 *   support.sap.com/en/offerings-programs/strategy.html; SAP News
 *   2026-10 "Planning Beyond 2030" says the dates have not moved. A narrower
 *   option to 2033 centers on ECC, not the full suite (same SAP News).
 * - S/4HANA: SAP commits to maintain at least one release to end of 2040
 *   (SAP announcement 2020, support.sap.com strategy).
 * - SAP Q3 2026 quarterly statement (2026-10-21): current cloud backlog
 *   EUR 24.1bn, +28% (+26% at constant currencies). The pasted "Cloud ERP
 *   Suite revenue +29%" was in the backlog table, so not used.
 * - The pasted JSUG figures (30% / 17% / 10%) are not in JSUG's public
 *   executive summary (full results are members only), so not used.
 *   Dentsu Soken SAP user survey 2025 (295 companies, 2025-12-17, via
 *   enterprisezine.jp/news/detail/23392) is used instead.
 * The part of the paste about the owner's own career is left out
 * (experience kept low key).
 */
export const sapConsultantFuture: ColumnArticle = {
  slug: 'sap-consultant-future',
  status: 'published',
  publishedAt: '2026-12-08',
  category: 'career',
  topic: 'career',
  cardTitle: 'SAPコンサルの将来性',
  title: 'SAPコンサルの将来性｜2027年のあとに減る仕事、残る仕事、増える仕事',
  summary:
    'SAPコンサルの仕事は、2027年を境に急になくなるわけではありません。ECCの保守期限の本当の意味、2030年までと2030年以降に案件の中身がどう変わるか、AIが入ってきている場面、これから価値が下がる経験と上がる経験を整理しました。',
  keywords: [
    'SAPコンサル',
    '将来性',
    '2027年問題',
    '2030年',
    'ECC',
    'S/4HANA',
    'AI',
    'Clean Core',
    'BTP',
    'キャリア',
    '転職',
  ],
  hasAffiliateLinks: true,
  related: [
    { label: 'SAPコンサルのキャリアパス', href: '/articles/sap-consultant-career-path' },
    { label: 'SAPコンサルはきつい？', href: '/articles/sap-consultant-hard' },
    { label: 'SAPコンサルの年収', href: '/articles/sap-consultant-salary' },
    { label: 'SAPのキャリアガイド', href: '/career' },
  ],
  body: [
    {
      type: 'p',
      text: '「SAPの案件は2027年問題のあとに一気に減るのでは」「AIでコンサルの仕事はなくなるのでは」という声を聞くことがあります。結論からいうと、2027年末を境にSAPの案件が急に減る、という見方はしなくてよいです。ただ、案件の中身はこれから大きく変わっていきます。',
    },
    {
      type: 'p',
      text: 'この記事では、保守期限の事実を確かめたうえで、2030年までと2030年以降に何の仕事が減り、何が残り、何が増えるかを整理します。そのうえで、これから価値が下がりやすい経験と、上がりやすい経験を挙げます。',
    },

    { type: 'h', text: '一言でいうと、なくならないが中身が変わる' },
    {
      type: 'list',
      items: [
        '2027〜2030年：古いSAP（ECC）から新しいS/4HANAへの移行の後半戦。間に合わなかった大きな会社や複雑な会社が残るので、難しい案件はむしろ増えるかもしれない',
        '2030年前後から：ECCから移す仕事そのものは減る。代わりに、稼働後の改善、海外への展開、データやAIの活用などの仕事が増える',
        'コンサル個人で見ると：移行の作業だけ、操作だけに詳しい人は厳しくなり、業務知識に何かを掛け合わせられる人の価値が上がる',
      ],
    },

    { type: 'h', text: 'まず事実：ECCの保守は2027年で終わりではない' },
    {
      type: 'p',
      text: '「2027年問題」と呼ばれるのは、ECCを含むSAP Business Suite 7の通常の保守（メインストリーム保守）が2027年末で終わるためです。ただ、SAPは追加の保守料を払えば2030年末まで保守を続けられる延長保守を用意しています。',
    },
    {
      type: 'table',
      caption: 'SAPの主な保守期限',
      stack: true,
      headers: ['対象', '期限', '中身'],
      rows: [
        ['ECC（Business Suite 7）の通常の保守', '2027年12月31日まで', '追加の費用なしで受けられる保守'],
        ['ECC（Business Suite 7）の延長保守', '2028年1月〜2030年12月31日', '希望する会社だけが、追加の費用を払って受ける。年間保守料の料率（ライセンス費用に対する割合）が2ポイント上がる。たとえば22%なら24%になり、保守料は1割ほど増える'],
        ['S/4HANA', '少なくとも2040年末まで', 'SAPが、少なくとも1つのリリース（版）を保守し続けると約束している'],
      ],
    },
    {
      type: 'p',
      text: 'SAPは2026年10月の発表でも、2027年と2030年の期限は変わっていないと改めて説明しています。ECCの一部に限って2033年までの選択肢も示されていますが、対象は限られます。',
    },
    {
      type: 'p',
      text: '移行もまだ途中です。電通総研の「SAPユーザー意識調査」2025年度版（国内でSAPを使う295社が対象）では、S/4HANAを使う会社の割合は増え続けている一方で、増え方は鈍くなっています。移行を終えていない会社が、2027年以降もかなり残ると考えるのが自然です。',
    },

    { type: 'h', text: '2027〜2030年：移行の後半戦は難しい案件が残る' },
    {
      type: 'p',
      text: '2027年までに移行できなかった会社には、規模が大きい、海外の拠点が多い、独自の機能（アドオン）が多いなど、移行が難しい理由を抱えたところが多く含まれます。そのため、この時期の案件は単純なものより、手間のかかるものが中心になると考えられます。',
    },
    {
      type: 'list',
      items: [
        '今のECCをそのまま変換するだけでなく、残すデータや組織を選んで移す移行（Selective Data Transition）',
        '各国の拠点で別々だったシステムを、共通の形（グローバルテンプレート）にそろえる移行',
        '会社の合併や分割と同時に進める移行',
        'SAPとつながっている周りのシステムの切り替え',
      ],
    },

    { type: 'h', text: '2030年前後から：減る仕事と増える仕事' },
    {
      type: 'p',
      text: '2030年前後からは、ECCから移す仕事そのものの割合は確実に下がっていきます。一方で、S/4HANAに移ったあとの仕事が増えていきます。',
    },
    {
      type: 'table',
      caption: '移行のあとに増えそうな仕事',
      stack: true,
      headers: ['仕事', '中身'],
      rows: [
        ['稼働後の改善・追加導入', '一度入れて終わりではなく、まだ使っていない機能、Fiori（SAPの新しい画面）、ワークフロー、決算の効率化、連結決算（Group Reporting）などを足していく'],
        ['海外への展開（ロールアウト）', '本社で作ったS/4HANAの形を、海外の子会社に広げていく。移行の波が終わっても長く残る'],
        ['S/4HANAのアップグレード', 'S/4HANAも同じ版をずっと使えるわけではなく、新しい版に上げる作業が定期的に発生する'],
        ['アドオンの整理・BTPでの拡張', 'ECCの時代に作り込んだ独自機能（Z開発）を見直す。SAPは、本体を標準のまま保ち（Clean Core）、追加の機能は外側のBTP（SAPのクラウド開発基盤）で作る方向に寄せている'],
        ['データ・分析', 'Datasphere、SAC（SAP Analytics Cloud）などで、SAPのデータを経営や業務にどう使うかを考える'],
        ['AIを業務に組み込む', 'AI単体ではなく、「会計のこの承認業務を、SAPのAI（Joule）でどう変えるか」のように、業務知識と組み合わせる仕事'],
        ['運用保守と継続的な改善', '権限、障害、法改正、決算、他システムとのつなぎ、マスタの変更、組織の再編など。基幹システムなので、この仕事はなくならない'],
      ],
    },
    {
      type: 'p',
      text: 'SAP自身の稼ぎ方も、移行のあとの仕事が増える方向に移っています。2026年7〜9月期の決算では、クラウドの契約で今後1年に見込む売上（current cloud backlog）が241億ユーロと、前の年の同じ時期より28%増えました。ECCの保守料で稼ぐ形から、クラウドのERPと、それを使い続けてもらうサービスで稼ぐ形へ、SAP自身が軸足を移しているということです。',
    },

    { type: 'h', text: 'AIで変わってきていること' },
    {
      type: 'p',
      text: '現場の感覚としても、コンサルの仕事は少しずつ変わりつつあります。AIが入ってきているのは、たとえば次のような場面です。',
    },
    {
      type: 'list',
      items: [
        'テストの自動化：特にアドオン（独自に作った機能）のテストで、AIを使う場面が増えている',
        '入金消込の自動化：入金と請求を照らし合わせる作業をAIで自動化する試みはある。ただ、実際の業務で使われている例はまだかなり少ない',
      ],
    },
    {
      type: 'p',
      text: '今のところ、AIが置き換えているのは決まった手順の繰り返しが中心で、業務をどう組み立てるかを考える仕事ではありません。ただ、作業の一部が自動になるほど、コンサルに求められるのは「何をどう変えるか」を決める側の仕事になっていきます。',
    },

    { type: 'h', text: '価値が下がりやすい経験、上がりやすい経験' },
    {
      type: 'p',
      text: '移行の波の移り変わりとAIの広がりをコンサル個人に当てはめると、経験の価値は次のように分かれていくと考えられます。',
    },
    {
      type: 'table',
      caption: 'これからの経験の価値',
      stack: true,
      headers: ['分類', '経験の例'],
      rows: [
        ['価値が下がりやすい', 'ECCからS/4HANAへの変換（コンバージョン）だけできる／SAP GUI（従来の画面）のTコード（画面を呼び出す番号）だけに詳しい／移行のテストだけを続けている'],
        ['残り続ける', '会計・購買・販売・生産などの業務知識／要件定義、Fit to Standard（標準の機能に業務を合わせる進め方）／障害の原因調べ／会計と物流をまたぐ理解／権限と内部統制／データ移行／他システムとのつなぎ'],
        ['価値が上がりそう', '業務知識＋BTP／業務知識＋AI／業務知識＋データ分析／海外の案件／S/4HANA Cloud、Private Cloud Editionの設計と運用／Clean Coreを前提に、標準の機能でどう業務を作るかを考えられる'],
      ],
    },
    {
      type: 'p',
      text: '共通しているのは、業務知識が土台になっていることです。移行の作業や操作の知識は、移行の波が去ったり、AIで自動になったりすると求められにくくなります。一方で、業務とSAPを結びつけて考える力は、どの時期でも必要とされます。そこに技術、データ、AI、海外のどれかを掛け合わせられると、2030年以降も選ばれやすくなります。',
    },
    {
      type: 'note',
      variant: 'tip',
      title: '「稼働後に全体を追える人」は強い',
      text: 'S/4HANAが動き始めたあとに何か問題が起きたとき、会計の伝票だけでなく、購買や生産のどこから来た問題かを追える人は、移行が終わっても必要とされます。1つのモジュールを深めながら、隣のモジュールとの境目や権限まで理解しておくと、移行のあとの仕事につながりやすくなります。',
    },

    { type: 'h', text: 'これからの時間の流れ' },
    {
      type: 'table',
      caption: 'SAPの仕事の流れ（見通し）',
      stack: true,
      headers: ['時期', '中心になる仕事'],
      rows: [
        ['2024〜2030年', 'ECCからS/4HANAへの移行の大きな波'],
        ['2027〜2032年', 'S/4HANA稼働後の安定化、海外への展開、アップグレード'],
        ['2030年代', 'Clean Core、BTP、データ、AIを使った継続的な業務改革'],
      ],
    },
    {
      type: 'p',
      text: '時期は重なりながら移っていくもので、ある年に急に切り替わるわけではありません。今のうちから、移行の経験に加えて、稼働後の仕事やデータ、AIに触れる機会を持っておくと、次の波に乗りやすくなります。',
    },

    { type: 'h', text: '次の波に合う経験を積める場所か' },
    {
      type: 'p',
      text: '今の会社で入れる案件が移行のテストばかり、ECCの保守ばかりという状態なら、2030年以降に向けた経験は積みにくくなります。S/4HANAの稼働後の改善、海外への展開、BTPやデータの案件にどれだけ関われるかは、会社によって大きく違います。',
    },
    {
      type: 'p',
      text: 'ほかの会社でどんな案件に入れそうかは、転職エージェントに聞くと早く分かります。すぐに転職するつもりがなくても、選択肢を知る目的で相談して構いません。コンサルティングファームへの転職を考えるなら、コンサル転職に強いエージェントが向いています。',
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
        ['ECC', '製品', 'SAPの古い基幹システム。Business Suite 7の中心'],
        ['S/4HANA', '製品', 'ECCの後継の新しい基幹システム'],
        ['メインストリーム保守', '保守', 'SAPが追加の費用なしで提供する通常の保守'],
        ['延長保守', '保守', '追加の保守料を払って、通常の保守の期限のあとも受けられる保守'],
        ['保守料率', '費用', 'ライセンス費用に対する年間保守料の割合'],
        ['Selective Data Transition', '移行方法', '残すデータや組織を選んでS/4HANAへ移す方法'],
        ['グローバルテンプレート', '導入方法', '各国の拠点で共通に使うシステムの形'],
        ['Fiori', '画面', 'SAPの新しい画面。ブラウザやスマホから使える'],
        ['Group Reporting', '機能', 'S/4HANAで連結決算を行う機能'],
        ['Clean Core', '方針', 'SAP本体を標準のまま保ち、独自の機能は外側で作る考え方'],
        ['BTP', '基盤', 'SAPのクラウド上の開発・連携の基盤（Business Technology Platform）'],
        ['Datasphere / SAC', '製品', 'SAPのデータ基盤と、分析・計画のツール'],
        ['Joule', 'AI', 'SAPの製品に組み込まれたAIアシスタント'],
        ['Fit to Standard', '進め方', '標準の機能に業務を合わせて導入する進め方'],
        ['Private Cloud Edition', '製品', 'S/4HANAを、その会社専用のクラウド環境で使う形'],
      ],
    },
  ],
};
