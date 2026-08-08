import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LevelUpResponseButtons } from "@/components/admin/level-up-response-buttons";

export default async function AdminLevelUpRequestsPage() {
  const requests = await prisma.levelUpRequest.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true, quizAttempt: true },
  });

  const showcaseCounts = await prisma.campExperience.groupBy({
    by: ["userId"],
    _count: { _all: true },
  });
  const countByUser = new Map(showcaseCounts.map((s) => [s.userId, s._count._all]));

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Level-Up Requests ({requests.length})</h1>
      {requests.length === 0 ? (
        <p className="text-muted-foreground">No level-up requests yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Camper</TableHead>
                <TableHead>Proposed level</TableHead>
                <TableHead>Quiz score</TableHead>
                <TableHead>Showcases</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">
                    <Link href={`/campers/${r.user.id}`} className="hover:underline">
                      {r.user.name}
                    </Link>
                  </TableCell>
                  <TableCell>{r.proposedLevel}</TableCell>
                  <TableCell>
                    {r.quizAttempt.score} / {r.quizAttempt.totalQuestions}
                  </TableCell>
                  <TableCell>
                    <Link href={`/campers/${r.user.id}`} className="hover:underline">
                      {countByUser.get(r.userId) ?? 0}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{r.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {r.status === "PENDING" && <LevelUpResponseButtons requestId={r.id} />}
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
