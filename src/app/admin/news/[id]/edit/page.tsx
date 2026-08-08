import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { NewsForm } from "@/components/news/news-form";

export default async function EditNewsArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await prisma.newsArticle.findUnique({ where: { id } });
  if (!article) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit {article.title}</h1>
      <NewsForm articleId={article.id} defaultValues={article} />
    </div>
  );
}
