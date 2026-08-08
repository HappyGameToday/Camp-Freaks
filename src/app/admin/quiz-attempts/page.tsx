import { prisma } from "@/lib/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminQuizAttemptsPage() {
  const attempts = await prisma.quizAttempt.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Quiz Attempts ({attempts.length})</h1>
      {attempts.length === 0 ? (
        <p className="text-muted-foreground">No quiz attempts yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attempts.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.user.name}</TableCell>
                  <TableCell>
                    {a.score} / {a.totalQuestions}
                  </TableCell>
                  <TableCell>{a.createdAt.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
