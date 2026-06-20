import type { Metadata } from "next";

import { EmailSignupForm } from "@/components/instagram/email-signup-form";
import { InstagramFooter } from "@/components/instagram/footer";

export const metadata: Metadata = {
  title: "Sign up • Instagram",
  description: "Sign up for Instagram",
};

export default function EmailSignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <div className="flex flex-1 items-start justify-center px-6 py-10">
        <EmailSignupForm />
      </div>

      <InstagramFooter showCopyright />
    </div>
  );
}
