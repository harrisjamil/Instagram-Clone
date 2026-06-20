"use client";

import Link from "next/link";
import {
  Clapperboard,
  Compass,
  Heart,
  Home,
  Menu,
  MessageCircle,
  Search,
  SquarePlus,
} from "lucide-react";

import { logout } from "@/app/actions/logout";
import { currentUserAvatar } from "@/lib/image-urls";
import { UserAvatar } from "./user-avatar";

type SidebarNavProps = {
  username: string;
  activePath?: string;
};

const navItems = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Search", href: "#", icon: Search },
  { label: "Explore", href: "#", icon: Compass },
  { label: "Reels", href: "#", icon: Clapperboard },
  { label: "Messages", href: "#", icon: MessageCircle },
  { label: "Notifications", href: "#", icon: Heart },
  { label: "Create", href: "#", icon: SquarePlus },
];

export function SidebarNav({ username, activePath = "/dashboard" }: SidebarNavProps) {
  return (
    <nav className="fixed left-0 top-0 z-30 hidden h-screen w-[72px] flex-col bg-white py-2 pl-3 pr-3 md:flex xl:w-[244px] xl:py-8 xl:pl-3 xl:pr-4">
      <Link
        href="/dashboard"
        className="mb-[19px] flex h-[48px] items-center px-3 xl:mb-8 xl:h-auto"
      >
        <span className="font-instagram-brand hidden text-[28px] leading-none text-[#262626] xl:inline">
          Instagram
        </span>
      </Link>

      <ul className="flex flex-1 flex-col">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = activePath === href;

          return (
          <li key={label}>
            <Link
              href={href}
              className={`flex h-[48px] items-center gap-4 rounded-lg px-3 transition-colors hover:bg-[#FAFAFA] xl:h-auto xl:py-3 ${
                active ? "font-bold" : "font-normal"
              }`}
            >
              <Icon
                className="size-6 shrink-0 text-[#262626]"
                strokeWidth={active ? 2.5 : 1.75}
                fill="none"
              />
              <span className="hidden text-[16px] text-[#262626] xl:inline">
                {label}
              </span>
            </Link>
          </li>
          );
        })}

        <li>
          <Link
            href={`/${username}`}
            className={`flex h-[48px] items-center gap-4 rounded-lg px-3 transition-colors hover:bg-[#FAFAFA] xl:h-auto xl:py-3 ${
              activePath === `/${username}` ? "font-bold" : "font-normal"
            }`}
          >
            <UserAvatar username={username} size="sm" src={currentUserAvatar} />
            <span className="hidden text-[16px] text-[#262626] xl:inline">
              Profile
            </span>
          </Link>
        </li>
      </ul>

      <div className="mt-auto">
        <button
          type="button"
          className="flex h-[48px] w-full items-center gap-4 rounded-lg px-3 transition-colors hover:bg-[#FAFAFA] xl:h-auto xl:py-3"
        >
          <Menu className="size-6 shrink-0 text-[#262626]" strokeWidth={1.75} />
          <span className="hidden text-[16px] text-[#262626] xl:inline">
            More
          </span>
        </button>

        <form action={logout} className="hidden xl:block">
          <button
            type="submit"
            className="w-full rounded-lg px-3 py-2 text-left text-[14px] text-[#8E8E8E] transition-colors hover:bg-[#FAFAFA] hover:text-[#262626]"
          >
            Log out
          </button>
        </form>
      </div>
    </nav>
  );
}
