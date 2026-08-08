import { requireRole } from "@/lib/require-role";

export default async function LenderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRole("LENDER", "ADMIN");
  return <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>;
}
