import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { prisma } from "@/lib/prisma";
import { readGuideMdx } from "@/lib/survival/content";
import { DangerBadge } from "@/components/survival/danger-badge";
import { Button } from "@/components/ui/button";

export default async function SurvivalGuideEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const entry = await prisma.survivalGuideEntry.findUnique({
    where: { slug },
    include: { quizQuestions: true },
  });
  if (!entry) notFound();

  let mdxSource: string;
  try {
    mdxSource = await readGuideMdx(slug);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div
        className="mb-6 h-56 w-full rounded-xl bg-cover bg-center"
        style={{ backgroundImage: `url(${entry.coverImageUrl})` }}
      />
      <div className="mb-2 flex items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {entry.category}
        </span>
        <DangerBadge level={entry.dangerLevel} />
      </div>
      <h1 className="text-3xl font-bold">{entry.title}</h1>
      <p className="mt-2 text-muted-foreground">{entry.summary}</p>

      <article className="prose prose-neutral mt-8 max-w-none prose-headings:font-semibold prose-a:text-primary">
        <MDXRemote source={mdxSource} />
      </article>

      {entry.quizQuestions.length > 0 && (
        <div className="mt-10 rounded-lg border bg-card p-6 text-center">
          <p className="mb-3 font-medium">Test what you just learned</p>
          <Button asChild>
            <Link href={`/quiz/${entry.id}`}>Take the quiz</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
