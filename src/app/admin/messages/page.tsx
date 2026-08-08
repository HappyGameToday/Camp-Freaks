import { prisma } from "@/lib/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminMessagesPage() {
  const messages = await prisma.chatMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { sender: true },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Chat Messages ({messages.length})</h1>
      <p className="mb-4 text-sm text-muted-foreground">
        Read-only view for moderation/inspection. Showing latest 200.
      </p>
      {messages.length === 0 ? (
        <p className="text-muted-foreground">No messages yet.</p>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sender</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Sent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium">{m.sender.name}</TableCell>
                  <TableCell className="max-w-md truncate">{m.body}</TableCell>
                  <TableCell>{m.createdAt.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
