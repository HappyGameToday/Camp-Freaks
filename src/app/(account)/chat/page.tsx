import Link from "next/link";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";

export default async function ChatInboxPage() {
  const user = await requireUser();
  const threads = await prisma.chatThread.findMany({
    where: { OR: [{ userAId: user.id }, { userBId: user.id }] },
    orderBy: { createdAt: "desc" },
    include: {
      userA: true,
      userB: true,
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Chat</h1>
      {threads.length === 0 ? (
        <p className="text-muted-foreground">
          No conversations yet. Contact a gear lender from a listing page to start one.
        </p>
      ) : (
        <div className="space-y-3">
          {threads.map((t) => {
            const other = t.userAId === user.id ? t.userB : t.userA;
            const lastMessage = t.messages[0];
            return (
              <Link key={t.id} href={`/chat/${t.id}`}>
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center justify-between py-4">
                    <div>
                      <p className="font-medium">{other.name}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {lastMessage ? lastMessage.body : "No messages yet"}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
