import { notFound } from "next/navigation";
import { requireUser } from "@/lib/require-role";
import { prisma } from "@/lib/prisma";
import { ChatThreadClient } from "@/app/(account)/chat/[threadId]/client";

export default async function ChatThreadPage({
  params,
}: {
  params: Promise<{ threadId: string }>;
}) {
  const { threadId } = await params;
  const user = await requireUser();

  const thread = await prisma.chatThread.findUnique({
    where: { id: threadId },
    include: {
      userA: true,
      userB: true,
      listing: true,
      messages: { orderBy: { createdAt: "asc" }, include: { sender: true } },
    },
  });

  if (!thread || (thread.userAId !== user.id && thread.userBId !== user.id)) notFound();

  const other = thread.userAId === user.id ? thread.userB : thread.userA;

  return (
    <ChatThreadClient
      threadId={thread.id}
      currentUserId={user.id}
      otherUserName={other.name}
      listingTitle={thread.listing?.title}
      initialMessages={thread.messages.map((m) => ({
        id: m.id,
        body: m.body,
        senderId: m.senderId,
        senderName: m.sender.name,
        createdAt: m.createdAt.toISOString(),
      }))}
    />
  );
}
