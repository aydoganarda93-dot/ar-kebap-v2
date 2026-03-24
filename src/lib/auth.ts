import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "@/lib/supabase";

export const authOptions: NextAuthOptions = {
  providers: [
    // ─── Google OAuth ───
    GoogleProvider({
      clientId: process.env.GOOGLE_ID ?? "",
      clientSecret: process.env.GOOGLE_SECRET ?? "",
    }),

    // ─── E-posta / Şifre ───
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "E-posta", type: "email" },
        password: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) return null;

          const { data: user, error } = await supabaseAdmin
            .from("users")
            .select("*")
            .eq("email", credentials.email)
            .single();

          if (error || !user) return null;

          // password_hash yoksa (Google ile kayıt olmuş) credentials ile giriş yapamaz
          if (!user.password_hash) return null;

          const valid = await bcrypt.compare(
            credentials.password,
            user.password_hash
          );
          if (!valid) return null;

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            points: user.points ?? 0,
            address: user.address ?? null,
            favorites: user.favorites ?? [],
          };
        } catch {
          return null;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/", // Ana sayfadaki drawer'dan giriş
  },

  callbacks: {
    // ─── İlk giriş: Supabase'e upsert ───
    async signIn({ user, account }) {
      try {
        if (account?.provider === "google") {
          await supabaseAdmin.from("users").upsert(
            {
              email: user.email!,
              name: user.name ?? "",
            },
            { onConflict: "email" }
          );
        }
        return true;
      } catch {
        return false;
      }
    },

    // ─── JWT'ye Supabase id ekle ───
    async jwt({ token, user, trigger }) {
      try {
        // İlk giriş veya session update tetiklendiğinde
        if (user || trigger === "update") {
          const { data: dbUser } = await supabaseAdmin
            .from("users")
            .select("id, points, address, favorites")
            .eq("email", token.email!)
            .single();

          if (dbUser) {
            token.id = dbUser.id;
            token.points = dbUser.points ?? 0;
            token.address = dbUser.address ?? null;
            token.favorites = dbUser.favorites ?? [];
          }
        }
        return token;
      } catch {
        return token;
      }
    },

    // ─── Session'ı zenginleştir ───
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.points = (token.points as number) ?? 0;
        session.user.address = (token.address as string) ?? null;
        session.user.favorites = (token.favorites as string[]) ?? [];
      }
      return session;
    },
  },
};
