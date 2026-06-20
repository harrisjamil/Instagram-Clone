"use client";

import Link from "next/link";
import {
  Clapperboard,
  Compass,
  Heart,
  Home,
  Search,
  SquarePlus,
} from "lucide-react";

import { currentUserAvatar } from "@/lib/image-urls";

import { UserAvatar } from "./user-avatar";

type MobileBottomNavProps = {
  username: string;
  activePath?: string;
};

const navItems = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Search", href: "#", icon: Search },
  { label: "Explore", href: "#", icon: Compass },
  { label: "Reels", href: "#", icon: Clapperboard },
  { label: "Create", href: "#", icon: SquarePlus },
];

export function MobileBottomNav({
  username,
  activePath = "/dashboard",
}: MobileBottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[#DBDBDB] bg-white px-2 py-2 md:hidden">
      {navItems.map(({ label, href, icon: Icon }) => {
        const active = activePath === href;

        return (
        <Link
          key={label}
          href={href}
          aria-label={label}
          className="flex p-2 text-[#262626]"
        >
          <Icon
            className="size-6 text-[#262626]"
            strokeWidth={active ? 2.5 : 1.75}
            fill="none"
          />
        </Link>
        );
      })}
      <Link
        href={`/${username}`}
        aria-label="Profile"
        className="flex p-2"
      >
        <UserAvatar username={username} size="xs" src={currentUserAvatar} />
      </Link>
    </nav>
  );
}

export function MobileTopBar() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#DBDBDB] bg-white px-4 py-3 md:hidden">
      <span className="font-instagram-brand text-[22px] leading-none text-[#262626]">
        Instagram
      </span>
      <button type="button" aria-label="Notifications">
        <Heart className="size-6 text-[#262626]" strokeWidth={1.75} />
      </button>
    </header>
  );
}
