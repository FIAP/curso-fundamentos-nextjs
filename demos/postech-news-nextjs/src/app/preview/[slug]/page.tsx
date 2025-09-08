import { redirect } from 'next/navigation';

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params;

  redirect(`/noticias/${slug}`);
}
