import Stripe from "stripe";
import type { CheckoutInput, CheckoutSession, PaymentProvider } from "@/lib/payments/provider";
import { prisma } from "@/lib/prisma";

function getStripeClient(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return new Stripe(key);
}

const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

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

function successCancelPath(input: CheckoutInput) {
  const kind = input.referenceType === "booking" ? "" : `/${input.referenceType}`;
  return {
    success: `/checkout/success${kind}/${input.referenceId}`,
    cancel: `/checkout/cancelled${kind}/${input.referenceId}`,
  };
}

export const stripeProvider: PaymentProvider = {
  name: "stripe",
  async createCheckoutSession(input: CheckoutInput): Promise<CheckoutSession> {
    const stripe = getStripeClient();
    const paths = successCancelPath(input);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "myr",
            unit_amount: input.amountCents,
            product_data: { name: input.description },
          },
          quantity: 1,
        },
      ],
      success_url: `${baseUrl}${paths.success}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}${paths.cancel}`,
    });

    await prisma.payment.upsert({
      where: referenceWhere(input),
      update: {
        amountCents: input.amountCents,
        provider: "stripe",
        status: "UNPAID",
        stripeSessionId: session.id,
        simulatedNote: null,
      },
      create: {
        ...referenceCreateData(input),
        amountCents: input.amountCents,
        provider: "stripe",
        status: "UNPAID",
        stripeSessionId: session.id,
        simulatedNote: null,
      },
    });

    return { url: session.url ?? "", sessionId: session.id };
  },
};
