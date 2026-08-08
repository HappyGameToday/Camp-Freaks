import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NEWS_CATEGORIES, NEWS_CATEGORY_LABELS } from "@/lib/validation/news";
import type { Prisma, NewsCategory } from "@prisma/client";

function isNewsCategory(value: string): value is NewsCategory {
  return (NEWS_CATEGORIES as readonly string[]).includes(value);
}

export default async function NewsIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; region?: string }>;
}) {
  const { category, region } = await searchParams;

  const where: Prisma.NewsArticleWhereInput = {
    ...(category && isNewsCategory(category) ? { category } : {}),
    ...(region ? { region } : {}),
  };

  const [articles, regions] = await Promise.all([
    prisma.newsArticle.findMany({
      where,
      orderBy: { publishedAt: "desc" },
    }),
    prisma.newsArticle.findMany({ distinct: ["region"], select: { region: true } }),
  ]);

  const categories = Object.entries(NEWS_CATEGORY_LABELS);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Camping News</h1>
      <p className="mb-8 text-muted-foreground">
        Gear releases, community stories, competitions, and safety alerts from Malaysia and around the world.
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        <Link
          href="/news"
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            !category ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          }`}
        >
          All categories
        </Link>
        {categories.map(([value, label]) => (
          <Link
            key={value}
            href={`/news?category=${value}${region ? `&region=${encodeURIComponent(region)}` : ""}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              category === value ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href={category ? `/news?category=${category}` : "/news"}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            !region ? "bg-secondary" : "hover:bg-muted"
          }`}
        >
          All regions
        </Link>
        {regions.map((r) => (
          <Link
            key={r.region}
            href={`/news?region=${encodeURIComponent(r.region)}${category ? `&category=${category}` : ""}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              region === r.region ? "bg-secondary" : "hover:bg-muted"
            }`}
          >
            {r.region}
          </Link>
        ))}
      </div>

      {articles.length === 0 ? (
        <p className="text-center text-muted-foreground">No articles match your filters.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`}>
              <Card className="h-full overflow-hidden pt-0 transition-shadow hover:shadow-md">
                <div
                  className="h-36 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${article.coverImageUrl})` }}
                />
                <CardHeader>
                  <div className="mb-1 flex items-center justify-between">
                    <Badge variant="secondary">{NEWS_CATEGORY_LABELS[article.category]}</Badge>
                    <span className="text-xs text-muted-foreground">{article.region}</span>
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{article.summary}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {article.publishedAt.toLocaleDateString()} · {article.authorName}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
