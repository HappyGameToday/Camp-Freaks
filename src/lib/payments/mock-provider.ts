import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import type { CheckoutInput, CheckoutSession, PaymentProvider } from "@/lib/payments/provider";

function referenceWhere(input: CheckoutInput) {
  if (input.referenceType === "booking") return { bookingId: input.referenceId };
  if (input.referenceType === "rental") return { rentalId: input.referenceId };
  return { orderId: input.referenceId };
}

function referenceCreateData(input: CheckoutInput) {
  if (input.referenceType === "booking") return { bookingId: input.referenceId };
  if (input.referenceType === "rental") return { rentalId: input.referenceId };
  return { orderId: input.referenceId };
}

export const mockProvider: PaymentProvider = {
  name: "mock",
  async createCheckoutSession(input: CheckoutInput): Promise<CheckoutSession> {
    const sessionId = `mock_${randomUUID()}`;

    await prisma.payment.upsert({
      where: referenceWhere(input),
      update: {
        amountCents: input.amountCents,
        provider: "mock",
        status: "UNPAID",
        stripeSessionId: sessionId,
        simulatedNote: "Simulated — no Stripe keys configured",
      },
      create: {
        ...referenceCreateData(input),
        amountCents: input.amountCents,
        provider: "mock",
        status: "UNPAID",
        stripeSessionId: sessionId,
        simulatedNote: "Simulated — no Stripe keys configured",
      },
    });

    const url =
      input.referenceType === "booking"
        ? `/checkout/simulated/${input.referenceId}?session=${sessionId}`
        : input.referenceType === "rental"
          ? `/checkout/simulated/rental/${input.referenceId}?session=${sessionId}`
          : `/checkout/simulated/order/${input.referenceId}?session=${sessionId}`;

    return { url, sessionId };
  },
};
