import Link from "next/link";

import { currentUserAvatar } from "@/lib/image-urls";

import { UserAvatar } from "./user-avatar";
import { footerLinks, suggestions } from "./mock-data";

type SuggestionsPanelProps = {
  username: string;
  fullName: string;
};

export function SuggestionsPanel({ username, fullName }: SuggestionsPanelProps) {
  return (
    <aside className="hidden w-[319px] shrink-0 lg:block">
      <div className="sticky top-[32px]">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href={`/${username}`}
            className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-80"
          >
            <UserAvatar username={username} size="lg" src={currentUserAvatar} />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-[#262626]">
                {username}
              </p>
              <p className="truncate text-[14px] text-[#8E8E8E]">{fullName}</p>
            </div>
          </Link>
          <button
            type="button"
            className="shrink-0 text-[12px] font-semibold text-[#0095F6] hover:text-[#1877F2]"
          >
            Switch
          </button>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[#8E8E8E]">
            Suggestions for you
          </span>
          <button
            type="button"
            className="text-[12px] font-semibold text-[#262626] hover:text-[#8E8E8E]"
          >
            See All
          </button>
        </div>

        <ul className="space-y-3">
          {suggestions.map((suggestion) => (
            <li
              key={suggestion.username}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex min-w-0 items-center gap-3">
                <UserAvatar
                  username={suggestion.username}
                  src={suggestion.avatar}
                />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-[#262626]">
                    {suggestion.username}
                  </p>
                  <p className="truncate text-[12px] text-[#8E8E8E]">
                    {suggestion.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="shrink-0 text-[12px] font-semibold text-[#0095F6] hover:text-[#1877F2]"
              >
                Follow
              </button>
            </li>
          ))}
        </ul>

        <footer className="mt-6">
          <nav className="flex flex-wrap gap-x-1 gap-y-1">
            {footerLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-[11px] text-[#C7C7C7] after:ml-1 after:content-['·'] last:after:content-none hover:underline"
              >
                {link}
              </a>
            ))}
          </nav>
          <p className="mt-4 text-[11px] uppercase text-[#C7C7C7]">
            © 2023 Instagram from Meta
          </p>
        </footer>
      </div>
    </aside>
  );
}
