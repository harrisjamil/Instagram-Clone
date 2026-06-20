"use client";

import Link from "next/link";
import { useActionState } from "react";

import { login, type LoginState } from "@/app/actions/login";
import { Input } from "@/components/ui/input";

import { InstagramLogo } from "./instagram-logo";
import { MetaLogo } from "./meta-logo";

function FacebookIcon() {
  return (
    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1877F2]">
      <svg
        aria-hidden="true"
        className="size-3 text-white"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    </span>
  );
}

const initialState: LoginState = {};

export function LoginCard() {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <div className="w-full p-10">
      <div className="mb-10 flex justify-center lg:hidden">
        <InstagramLogo className="h-12 w-12" />
      </div>

      <h1 className="mb-5 text-[1.1rem] text-[#262626]">
        Log into Instagram
      </h1>

      <form action={formAction} className="flex flex-col gap-2">
        <Input
          name="contact"
          type="text"
          placeholder="Mobile number, username or email"
          className="h-12 rounded-xl border-[#DBDBDB] bg-white px-4 text-[15px] shadow-none placeholder:text-[#737373] focus-visible:border-[#A8A8A8] focus-visible:ring-0"
          required
        />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          className="h-12 rounded-xl border-[#DBDBDB] bg-white px-4 text-[15px] shadow-none placeholder:text-[#737373] focus-visible:border-[#A8A8A8] focus-visible:ring-0"
          required
        />

        {state.error && (
          <p className="rounded-xl bg-[#FEE2E2] px-4 py-3 text-[14px] text-[#B91C1C]">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-2 h-12 w-full rounded-full bg-[#0064E0] text-[15px] font-semibold text-white transition-colors hover:bg-[#0056c7] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? "Logging in..." : "Log in"}
        </button>
      </form>

      <a
        href="#"
        className="mt-4 block text-center text-[15px] text-[#262626] hover:underline"
      >
        Forgot password?
      </a>

      <div className="mt-14 flex flex-col gap-3">
        <button
          type="button"
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DBDBDB] text-[15px] font-semibold text-[#262626] transition-colors hover:bg-[#FAFAFA]"
        >
          <FacebookIcon />
          Log in with Facebook
        </button>
        <Link
          href="/accounts/emailsignup"
          className="flex h-12 w-full items-center justify-center rounded-full border border-[#0064E0] bg-white text-[15px] font-semibold text-[#0064E0] transition-colors hover:bg-[#0064E0]/5"
        >
          Create new accounts
        </Link>
      </div>

      <div className="mt-16 flex justify-center">
        <MetaLogo className="h-3 w-auto" />
      </div>
    </div>
  );
}
