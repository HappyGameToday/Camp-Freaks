import type { Role, SkillLevel } from "@prisma/client";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: Role;
      skillLevel: SkillLevel | null;
    } & DefaultSession["user"];
  }

  interface User {
    role: Role;
    skillLevel?: SkillLevel | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: Role;
    skillLevel: SkillLevel | null;
  }
}
