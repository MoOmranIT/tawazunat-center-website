import { redirect } from "next/navigation";

export default async function MediaSlugRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/visuals/${slug}`);
}
