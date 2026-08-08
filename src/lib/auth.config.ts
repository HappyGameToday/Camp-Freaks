import type { NextAuthConfig } from "next-auth";
import type { Role, SkillLevel } from "@prisma/client";
import { prisma } from "@/lib/prisma";

// Shared between the full auth.ts (Server Actions/Components) and middleware.ts.
// Deliberately has no Credentials provider here — bcrypt + the provider's DB call
// only need to run on sign-in, which happens through auth.ts, not middleware.
export const authConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    // Re-fetches role/skillLevel from the DB on every call (not just at sign-in) so
    // that onboarding-quiz completion and admin-approved level-ups are reflected on
    // the user's very next request, without a manual session-refresh dance.
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id as string;
        token.role = (user as { role: Role }).role;
      }
      if (token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { role: true, skillLevel: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.skillLevel = dbUser.skillLevel as SkillLevel | null;
        }
      }
      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as Role;
        session.user.skillLevel = (token.skillLevel as SkillLevel | null) ?? null;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
