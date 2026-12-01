import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Get Started | Lucentaa",
  description: "Create a Lucentaa account.",
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Create an account to access the workspace, or explore our live interactive prototype at /demo with sample studies."
    >
      <SignupForm />
    </AuthShell>
  );
}
