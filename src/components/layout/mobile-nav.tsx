"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, LayoutDashboard, ClipboardList, MessageCircle, LogOut, Trophy } from "lucide-react";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_LINKS = [
  { href: "/campsites", label: "Campsites" },
  { href: "/gear", label: "Gear" },
  { href: "/shop", label: "Shop" },
  { href: "/survival", label: "Survival Guide" },
  { href: "/quiz", label: "Quiz" },
  { href: "/news", label: "News" },
  { href: "/community", label: "Community" },
];

export function MobileNav({
  userId,
  userName,
  isCamper,
  dashboardHref,
}: {
  userId?: string;
  userName?: string | null;
  isCamper?: boolean;
  dashboardHref?: string | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {NAV_LINKS.map((link) => (
          <DropdownMenuItem key={link.href} asChild>
            <Link href={link.href}>{link.label}</Link>
          </DropdownMenuItem>
        ))}
        {userName && (
          <>
            <DropdownMenuSeparator />
            {dashboardHref && (
              <DropdownMenuItem asChild>
                <Link href={dashboardHref}>
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <Link href="/account/checklist">
                <ClipboardList className="size-4" />
                Checklist
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/chat">
                <MessageCircle className="size-4" />
                Chat
              </Link>
            </DropdownMenuItem>
            {isCamper && userId && (
              <DropdownMenuItem asChild>
                <Link href={`/campers/${userId}`}>
                  <Trophy className="size-4" />
                  My Profile
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <Link href="/account">{userName}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
              <LogOut className="size-4" />
              Log out
            </DropdownMenuItem>
          </>
        )}
        {!userName && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/login">Log in</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/register">Sign up</Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
