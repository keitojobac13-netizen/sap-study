import Icon from './Icon';

/**
 * The paid note with the FI requirements-hearing questions. Empty until the
 * note is posted, so nothing renders and no link can point at a missing page.
 */
export const FI_HEARING_NOTE_URL: string | null = 'https://note.com/sapstudy/n/nfc0553af681d';

/**
 * A box under the Japanese FI sections that points to the paid note. The
 * people reading these pages are the ones who end up running FI hearings.
 * `data-ad-*` lets the existing click tracker count the clicks in GA.
 */
export default function NotePromo({ sectionId }: { sectionId: string }) {
  if (!FI_HEARING_NOTE_URL) return null;

  return (
    <aside id="fi-hearing-note" aria-label="FIの要件定義を担当する人へ" className="mt-10 scroll-mt-24 border border-rule bg-ground px-5 py-4">
      <h2 className="text-[0.85rem] font-semibold text-ink mb-1">FIの要件定義を担当する人へ</h2>
      <p className="text-[0.8rem] text-ink-mute leading-relaxed mb-3">
        FIの要件定義で業務側に聞くことを、11領域・約100問にまとめました。質問ごとに、なぜ聞くか・聞き漏らすと何が起きるか・答えで何が決まるかを付けています。
      </p>
      <a
        href={FI_HEARING_NOTE_URL}
        target="_blank"
        rel="noopener"
        data-ad-name="note-fi-hearing"
        data-ad-slot={`fi-section:${sectionId}`}
        className="text-[0.82rem] font-semibold text-accent leading-relaxed [word-break:auto-phrase] hover:underline"
      >
        SAP FIの要件定義ヒアリング質問リスト<span className="whitespace-nowrap">（note・有料）</span>
        <Icon name="arrow-right" className="inline w-3.5 h-3.5 ml-1 align-[-2px]" />
      </a>
    </aside>
  );
}
