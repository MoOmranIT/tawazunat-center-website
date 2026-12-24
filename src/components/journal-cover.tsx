import { Logo } from "@/components/logo";

export function JournalCover({
  line1,
  line2,
  vol,
}: {
  line1: string;
  line2: string;
  vol: string;
}) {
  return (
    <div className="book-stage">
      <div className="book">
        <div className="book-grid" aria-hidden="true" />
        <svg className="book-wing" viewBox="0 0 92 92" aria-hidden="true">
          <path d="M8 78 L8 18 L78 8" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <path d="M18 78 L18 28 L78 18" fill="none" stroke="#278FCC" strokeWidth="1.4" />
          <path d="M28 78 L28 38 L78 28" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <path d="M8 18 L28 38" fill="none" stroke="#8ec8ea" strokeWidth="1" />
        </svg>
        <Logo tone="white" width={188} className="cover-logo" />
        <div className="book-mid">
          <div className="book-rule" />
          <h3>
            {line1}
            <br />
            {line2}
          </h3>
          <div className="vol latin">{vol}</div>
        </div>
      </div>
    </div>
  );
}
