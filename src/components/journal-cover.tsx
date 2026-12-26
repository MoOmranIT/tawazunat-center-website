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
        <Logo tone="white" width={210} className="cover-logo" />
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
