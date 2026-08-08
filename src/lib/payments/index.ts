import type { PaymentProvider } from "@/lib/payments/provider";
import { mockProvider } from "@/lib/payments/mock-provider";
import { stripeProvider } from "@/lib/payments/stripe-provider";

export function getPaymentProvider(): PaymentProvider {
  return process.env.STRIPE_SECRET_KEY ? stripeProvider : mockProvider;
}

export function isSimulatedPaymentsMode(): boolean {
  return !process.env.STRIPE_SECRET_KEY;
}
