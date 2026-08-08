"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/require-role";
import { randomFakeCard } from "@/lib/payments/fake-card";

const FREE_SHIPPING_THRESHOLD_CENTS = 5000; // RM 50
const FLAT_SHIPPING_CENTS = 800; // RM 8

export interface CheckoutDetailsInput {
  fullName: string;
  address: string;
}

function validateDetails(details: CheckoutDetailsInput) {
  if (details.fullName.trim().length < 2) {
    throw new Error("Enter your full name");
  }
  if (details.address.trim().length < 10) {
    throw new Error("Enter a complete address");
  }
}

export async function confirmMockPayment(bookingId: string, details: CheckoutDetailsInput) {
  validateDetails(details);
  const user = await requireUser();
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { payment: true },
  });
  if (!booking || booking.camperId !== user.id) {
    throw new Error("Booking not found");
  }
  if (!booking.payment || booking.payment.provider !== "mock") {
    throw new Error("No simulated payment session for this booking");
  }

  const { brand, last4 } = randomFakeCard();

  await prisma.$transaction([
    prisma.payment.update({
      where: { bookingId },
      data: {
        status: "SIMULATED_SUCCESS",
        buyerName: details.fullName.trim(),
        buyerAddress: details.address.trim(),
        cardBrand: brand,
        cardLast4: last4,
        simulatedNote: "Simulated — no Stripe keys configured",
      },
    }),
    prisma.booking.update({
      where: { id: bookingId },
      data: { status: "CONFIRMED" },
    }),
  ]);
}

export async function confirmMockOrderPayment(orderId: string, details: CheckoutDetailsInput) {
  validateDetails(details);
  const user = await requireUser();
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { payment: true },
  });
  if (!order || order.userId !== user.id) {
    throw new Error("Order not found");
  }
  if (!order.payment || order.payment.provider !== "mock") {
    throw new Error("No simulated payment session for this order");
  }

  const shippingCents = order.totalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
  const { brand, last4 } = randomFakeCard();

  await prisma.$transaction([
    prisma.payment.update({
      where: { orderId },
      data: {
        status: "SIMULATED_SUCCESS",
        shippingCents,
        buyerName: details.fullName.trim(),
        buyerAddress: details.address.trim(),
        cardBrand: brand,
        cardLast4: last4,
        simulatedNote: "Simulated — no Stripe keys configured",
      },
    }),
    prisma.order.update({
      where: { id: orderId },
      data: { status: "PAID" },
    }),
  ]);
}

export async function confirmMockRentalDeposit(rentalId: string, details: CheckoutDetailsInput) {
  validateDetails(details);
  const user = await requireUser();
  const rental = await prisma.rentalBooking.findUnique({
    where: { id: rentalId },
    include: { payment: true },
  });
  if (!rental || rental.renterId !== user.id) {
    throw new Error("Rental not found");
  }
  if (!rental.payment || rental.payment.provider !== "mock") {
    throw new Error("No simulated payment session for this rental");
  }

  const { brand, last4 } = randomFakeCard();

  await prisma.payment.update({
    where: { rentalId },
    data: {
      status: "SIMULATED_SUCCESS",
      buyerName: details.fullName.trim(),
      buyerAddress: details.address.trim(),
      cardBrand: brand,
      cardLast4: last4,
      simulatedNote: "Simulated — no Stripe keys configured",
    },
  });
}
