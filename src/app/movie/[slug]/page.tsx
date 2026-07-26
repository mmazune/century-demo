import { redirect } from "next/navigation";

export default async function LegacyMoviePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/movies/${slug}`);
}
