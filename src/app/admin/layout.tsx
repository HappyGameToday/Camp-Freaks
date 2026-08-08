import Link from "next/link";
import { requireRole } from "@/lib/require-role";

const ADMIN_LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/campsites", label: "Campsites" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/gear", label: "Gear Listings" },
  { href: "/admin/rentals", label: "Rentals" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/survival", label: "Survival Guide" },
  { href: "/admin/quiz-attempts", label: "Quiz Attempts" },
  { href: "/admin/skill-quiz", label: "Skill Quizzes" },
  { href: "/admin/level-up-requests", label: "Level-Up Requests" },
  { href: "/admin/news", label: "News" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRole("ADMIN");

  return (
    <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
      <aside className="hidden w-48 shrink-0 md:block">
        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Admin
        </p>
        <nav className="flex flex-col gap-1">
          {ADMIN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-1.5 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="mt-6 rounded-md border bg-muted/50 px-2 py-2 text-xs text-muted-foreground">
          Raw DB access: run{" "}
          <code className="rounded bg-muted px-1">npx prisma studio</code> for
          a full database GUI.
        </p>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
