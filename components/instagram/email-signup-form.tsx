"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ChevronLeft, ChevronDown, Info } from "lucide-react";

import { signup, type SignupState } from "@/app/actions/signup";
import { Input } from "@/components/ui/input";
import { MetaLogo } from "./meta-logo";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const days = Array.from({ length: 31 }, (_, i) => i + 1);
const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

const inputClassName =
  "h-12 rounded-xl border-[#DBDBDB] bg-white px-4 text-[15px] shadow-none placeholder:text-[#737373] focus-visible:border-[#A8A8A8] focus-visible:ring-0";

const selectClassName =
  "h-12 w-full appearance-none rounded-xl border border-[#DBDBDB] bg-white px-4 pr-10 text-[15px] text-[#737373] outline-none focus:border-[#A8A8A8]";

function FormLabel({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-[15px] font-medium text-[#262626]"
    >
      {children}
    </label>
  );
}

function LegalLink({ children }: { children: React.ReactNode }) {
  return (
    <a href="#" className="text-[#0064E0] hover:underline">
      {children}
    </a>
  );
}

const initialState: SignupState = {};

export function EmailSignupForm() {
  const [state, formAction, isPending] = useActionState(signup, initialState);

  return (
    <div className="w-full max-w-[400px]">
      <Link
        href="/"
        className="mb-6 inline-flex items-center text-[#262626] hover:opacity-70"
        aria-label="Go back"
      >
        <ChevronLeft className="size-6" strokeWidth={1.5} />
      </Link>

      <div className="mb-6">
        <MetaLogo className="h-3.5 w-auto" />
      </div>

      <h1 className="mb-2 text-[1.35rem] font-semibold text-[#262626]">
        Get started on Instagram
      </h1>
      <p className="mb-6 text-[15px] text-[#737373]">
        Sign up to see photos and videos from your friends.
      </p>

      <form action={formAction} className="flex flex-col gap-4">
        <div>
          <FormLabel htmlFor="contact">Mobile number or email</FormLabel>
          <Input
            id="contact"
            name="contact"
            type="text"
            placeholder="Mobile number or email"
            className={inputClassName}
            required
          />
          <p className="mt-2 text-[12px] leading-[1.4] text-[#737373]">
            You may receive notifications from us.{" "}
            <LegalLink>Learn why we ask for your contact information</LegalLink>
          </p>
        </div>

        <div>
          <FormLabel htmlFor="password">Password</FormLabel>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            className={inputClassName}
            minLength={6}
            required
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center gap-1">
            <span className="text-[15px] font-medium text-[#262626]">
              Birthday
            </span>
            <Info className="size-3.5 text-[#737373]" strokeWidth={2} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="relative">
              <select
                name="month"
                className={selectClassName}
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Month
                </option>
                {months.map((month, index) => (
                  <option
                    key={month}
                    value={index + 1}
                    className="text-[#262626]"
                  >
                    {month}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#737373]" />
            </div>
            <div className="relative">
              <select
                name="day"
                className={selectClassName}
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Day
                </option>
                {days.map((day) => (
                  <option key={day} value={day} className="text-[#262626]">
                    {day}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#737373]" />
            </div>
            <div className="relative">
              <select
                name="year"
                className={selectClassName}
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Year
                </option>
                {years.map((year) => (
                  <option key={year} value={year} className="text-[#262626]">
                    {year}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#737373]" />
            </div>
          </div>
        </div>

        <div>
          <FormLabel htmlFor="fullName">Name</FormLabel>
          <Input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Full name"
            className={inputClassName}
            required
          />
        </div>

        <div>
          <FormLabel htmlFor="username">Username</FormLabel>
          <Input
            id="username"
            name="username"
            type="text"
            placeholder="Username"
            className={inputClassName}
            required
          />
        </div>

        {state.error && (
          <p className="rounded-xl bg-[#FEE2E2] px-4 py-3 text-[14px] text-[#B91C1C]">
            {state.error}
          </p>
        )}

        <div className="mt-1 space-y-3 text-[12px] leading-[1.45] text-[#737373]">
          <p>
            People who use our service may have uploaded your contact
            information to Instagram. <LegalLink>Learn more</LegalLink>
          </p>
          <p>
            By tapping Submit, you agree to create an account and to
            Instagram&apos;s <LegalLink>Terms</LegalLink>,{" "}
            <LegalLink>Privacy Policy</LegalLink> and{" "}
            <LegalLink>Cookies Policy</LegalLink>.
          </p>
          <p>
            The <LegalLink>Privacy Policy</LegalLink> describes the ways we can
            use the information we collect when you create an account. For
            example, we use this information to provide, personalize and
            improve our products, including ads.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="mt-1 h-12 w-full rounded-xl bg-[#0064E0] text-[15px] font-semibold text-white transition-colors hover:bg-[#0056c7] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? "Submitting..." : "Submit"}
        </button>

        <Link
          href="/"
          className="flex h-12 w-full items-center justify-center rounded-xl border border-[#DBDBDB] text-[15px] font-semibold text-[#262626] transition-colors hover:bg-[#FAFAFA]"
        >
          I already have an account
        </Link>
      </form>
    </div>
  );
}
