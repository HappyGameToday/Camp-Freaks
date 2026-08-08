export interface CheckoutInput {
  referenceId: string;
  referenceType: "booking" | "order" | "rental";
  amountCents: number;
  description: string;
}

export interface CheckoutSession {
  url: string;
  sessionId: string;
}

export interface PaymentProvider {
  name: "mock" | "stripe";
  createCheckoutSession(input: CheckoutInput): Promise<CheckoutSession>;
}
