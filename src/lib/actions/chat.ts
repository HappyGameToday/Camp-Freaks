"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/require-role";

export async function startThread(otherUserId: string, listingId: string) {
  const user = await requireUser();
  if (otherUserId === user.id) {
    throw new Error("Cannot start a chat with yourself");
  }

  const [userAId, userBId] =
    user.id < otherUserId ? [user.id, otherUserId] : [otherUserId, user.id];

  const thread = await prisma.chatThread.upsert({
    where: {
      userAId_userBId_listingId: { userAId, userBId, listingId },
    },
    update: {},
    create: { userAId, userBId, listingId },
  });

  return thread.id;
}
