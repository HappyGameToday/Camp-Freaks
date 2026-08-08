import Link from "next/link";
import { Tent, MessageCircle, ClipboardList, LayoutDashboard, Trophy } from "lucide-react";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { MobileNav } from "@/components/layout/mobile-nav";
import { CartIcon } from "@/components/shop/cart-icon";

const NAV_LINKS = [
  { href: "/campsites", label: "Campsites" },
  { href: "/gear", label: "Gear" },
  { href: "/shop", label: "Shop" },
  { href: "/survival", label: "Survival Guide" },
  { href: "/quiz", label: "Quiz" },
  { href: "/news", label: "News" },
  { href: "/community", label: "Community" },
];

export async function Navbar() {
  const session = await auth();
  const user = session?.user;

  const dashboardHref =
    user?.role === "ADMIN"
      ? "/admin"
      : user?.role === "HOST"
        ? "/host/campsites"
        : user?.role === "LENDER"
          ? "/lender/listings"
          : null;

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
          <Tent className="size-6" />
          Camp Freaks
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          {user ? (
            <>
              {dashboardHref && (
                <Button variant="ghost" size="sm" asChild>
                  <Link href={dashboardHref}>
                    <LayoutDashboard className="size-4" />
                    Dashboard
                  </Link>
                </Button>
              )}
              <Button variant="ghost" size="sm" asChild>
                <Link href="/account/checklist">
                  <ClipboardList className="size-4" />
                  Checklist
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/chat">
                  <MessageCircle className="size-4" />
                  Chat
                </Link>
              </Button>
              {user.role === "CAMPER" && (
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/campers/${user.id}`}>
                    <Trophy className="size-4" />
                    My Profile
                  </Link>
                </Button>
              )}
              <Button variant="outline" size="sm" asChild>
                <Link href="/account">{user.name}</Link>
              </Button>
              <SignOutButton />
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">Sign up</Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1">
          <CartIcon />
          <MobileNav
            userId={user?.id}
            userName={user?.name}
            isCamper={user?.role === "CAMPER"}
            dashboardHref={dashboardHref}
          />
        </div>
      </div>
    </header>
  );
}
