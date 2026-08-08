import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { DangerBadge } from "@/components/survival/danger-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminSurvivalPage() {
  const entries = await prisma.survivalGuideEntry.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { quizQuestions: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Survival Guide ({entries.length})</h1>
        <Button asChild>
          <Link href="/admin/survival/new">New guide</Link>
        </Button>
      </div>
      {entries.length === 0 ? (
        <p className="text-muted-foreground">No guide entries yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Danger</TableHead>
                <TableHead>Quiz questions</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.title}</TableCell>
                  <TableCell>{e.category}</TableCell>
                  <TableCell>
                    <DangerBadge level={e.dangerLevel} />
                  </TableCell>
                  <TableCell>{e._count.quizQuestions}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/survival/${e.id}/edit`}>Edit</Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/survival/${e.id}`}>Quiz</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
