import { Suspense } from "react";
import Link from "next/link";
import { SignupForm } from "@/components/auth/SignupForm";
import { APP_NAME } from "@/lib/constants";

export default function SignupPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="font-display text-3xl font-bold">Join {APP_NAME}</h1>
      <p className="mt-2 text-sm text-muted">
        Create an account to save your favourite emerging artists.
      </p>

      <Suspense fallback={<div className="mt-8 h-56 animate-pulse rounded-xl bg-surface" />}>
        <SignupForm />
      </Suspense>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-accent hover:text-accent-hover">
          Log in
        </Link>
      </p>
    </div>
  );
}
