import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { LoginPanel } from "./login-panel";

// Googlebot lands here after the "/" redirect (often with ?callbackUrl=...).
// One canonical keeps every variant of the login URL as a single page.
export const metadata: Metadata = {
  alternates: { canonical: "/login" },
};

async function authenticate(formData: FormData) {
  "use server";

  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/login?error=1");
    }
    throw error;
  }
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return <LoginPanel authenticate={authenticate} error={error} />;
}
