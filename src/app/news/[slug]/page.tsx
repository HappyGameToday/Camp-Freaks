import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { NEWS_CATEGORY_LABELS } from "@/lib/validation/news";

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await prisma.newsArticle.findUnique({ where: { slug } });
  if (!article) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div
        className="mb-6 h-56 w-full rounded-xl bg-cover bg-center"
        style={{ backgroundImage: `url(${article.coverImageUrl})` }}
      />
      <div className="mb-2 flex items-center gap-2">
        <Badge variant="secondary">{NEWS_CATEGORY_LABELS[article.category]}</Badge>
        <span className="text-xs text-muted-foreground">{article.region}</span>
      </div>
      <h1 className="text-3xl font-bold">{article.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {article.publishedAt.toLocaleDateString()} · {article.authorName}
      </p>

      <article className="prose prose-neutral mt-8 max-w-none prose-headings:font-semibold prose-a:text-primary">
        <MDXRemote source={article.body} />
      </article>
    </div>
  );
}
