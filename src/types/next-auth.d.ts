import { DefaultSession, DefaultUser } from "next-auth";
import { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      points: number;
      address: string | null;
      favorites: string[];
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    points: number;
    address: string | null;
    favorites: string[];
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    points: number;
    address: string | null;
    favorites: string[];
  }
}
