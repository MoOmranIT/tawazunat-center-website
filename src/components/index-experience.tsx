import { IndexMethod } from "@/components/index-method";
import { IndexScale } from "@/components/index-scale";

export function IndexHeroScale({ label }: { label: string }) {
  return <IndexScale label={label} />;
}

export function IndexMethodSection({
  title,
  lead,
  pillars,
}: {
  title: string;
  lead: string;
  pillars: { id: string; num: string; title: { ar: string }; body: { ar: string } }[];
}) {
  return <IndexMethod title={title} lead={lead} pillars={pillars} />;
}
