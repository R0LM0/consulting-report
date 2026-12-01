import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Deliberately built from the lightweight authConfig (no providers, no
// Prisma/bcrypt) rather than @/auth, so this stays Edge-runtime safe.
// Route protection itself is handled by authConfig's `authorized` callback.
export default NextAuth(authConfig).auth;

export const config = {
  // Run on every route except static assets, a short list of public metadata
  // files and the auth API routes (NextAuth's own endpoints must stay reachable
  // while unauthenticated). Without the public files here, the auth redirect
  // answers 307 -> /login for crawlers and Google never sees the site icon.
  // Every page and every other API route stays protected. Next.js needs this
  // to be a static literal, so keep it as plain text.
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon\\.ico$|favicon-48\\.png$|icon\\.svg$|icon-192\\.png$|apple-touch-icon\\.png$|robots\\.txt$).*)",
  ],
};
