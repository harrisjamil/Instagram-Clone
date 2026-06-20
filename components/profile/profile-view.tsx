"use client";

import Image from "next/image";
import {
  ChevronDown,
  Grid3x3,
  LayoutGrid,
  MoreHorizontal,
  SquarePlay,
  Tag,
  UserPlus,
} from "lucide-react";

import type { ProfileData } from "@/lib/profile-data";

function VerifiedBadge() {
  return (
    <svg
      aria-label="Verified"
      className="size-3.5 shrink-0 text-[#0095F6]"
      fill="currentColor"
      viewBox="0 0 40 40"
    >
      <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.636 3.094 20 0 25.359l5.432 3.137v5.905h5.995L14.638 40l5.36-3.094L25.358 40l2.972-5.15h6.234v-6.354L40 25.364 36.905 20 40 14.641l-5.432-3.132V5.432h-6.234L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.317-11.954 13.323-7.124-7.002 2.324-2.364 4.822 4.745 9.406-10.419Z" />
    </svg>
  );
}

function ProfileAvatar({
  avatar,
  username,
  hasStory,
}: {
  avatar: string;
  username: string;
  hasStory: boolean;
}) {
  const image = (
    <div className="size-[150px] overflow-hidden rounded-full md:size-[150px]">
      <Image
        src={avatar}
        alt={username}
        width={150}
        height={150}
        className="size-full object-cover"
        priority
      />
    </div>
  );

  if (!hasStory) {
    return image;
  }

  return (
    <div className="rounded-full bg-gradient-to-tr from-[#FEDA75] via-[#FA7E1E] via-[#D62976] to-[#962FBF] p-[3px]">
      <div className="rounded-full bg-white p-[3px]">{image}</div>
    </div>
  );
}

function ProfileActions({ isOwnProfile }: { isOwnProfile: boolean }) {
  if (isOwnProfile) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="h-8 rounded-lg bg-[#EFEFEF] px-4 text-[14px] font-semibold text-[#262626] hover:bg-[#DBDBDB]"
        >
          Edit profile
        </button>
        <button
          type="button"
          className="h-8 rounded-lg bg-[#EFEFEF] px-4 text-[14px] font-semibold text-[#262626] hover:bg-[#DBDBDB]"
        >
          View archive
        </button>
        <button
          type="button"
          className="flex size-8 items-center justify-center rounded-lg bg-[#EFEFEF] text-[#262626] hover:bg-[#DBDBDB]"
          aria-label="More options"
        >
          <MoreHorizontal className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="flex h-8 items-center gap-1 rounded-lg bg-[#EFEFEF] px-4 text-[14px] font-semibold text-[#262626] hover:bg-[#DBDBDB]"
      >
        Following
        <ChevronDown className="size-4" />
      </button>
      <button
        type="button"
        className="h-8 rounded-lg bg-[#EFEFEF] px-4 text-[14px] font-semibold text-[#262626] hover:bg-[#DBDBDB]"
      >
        Message
      </button>
      <button
        type="button"
        className="flex size-8 items-center justify-center rounded-lg bg-[#EFEFEF] text-[#262626] hover:bg-[#DBDBDB]"
        aria-label="Similar accounts"
      >
        <UserPlus className="size-4" />
      </button>
      <button
        type="button"
        className="flex size-8 items-center justify-center rounded-lg bg-[#EFEFEF] text-[#262626] hover:bg-[#DBDBDB]"
        aria-label="More options"
      >
        <MoreHorizontal className="size-4" />
      </button>
    </div>
  );
}

type ProfileTab = "posts" | "reels" | "tagged";

const tabs: { id: ProfileTab; label: string; icon: typeof Grid3x3 }[] = [
  { id: "posts", label: "Posts", icon: Grid3x3 },
  { id: "reels", label: "Reels", icon: SquarePlay },
  { id: "tagged", label: "Tagged", icon: Tag },
];

export function ProfileView({ profile }: { profile: ProfileData }) {
  return (
    <div className="mx-auto w-full max-w-[935px] px-4 pb-20 pt-4 md:pb-16 md:pt-8">
      <header className="mb-11 flex flex-col gap-6 md:flex-row md:gap-8">
        <div className="flex justify-center md:justify-start">
          <ProfileAvatar
            avatar={profile.avatar}
            username={profile.username}
            hasStory={profile.hasStory}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:gap-4">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <h1 className="text-[20px] font-normal text-[#262626]">
                {profile.username}
              </h1>
              {profile.verified && <VerifiedBadge />}
            </div>
            <div className="hidden md:block">
              <ProfileActions isOwnProfile={profile.isOwnProfile} />
            </div>
          </div>

          <ul className="mb-5 flex justify-center gap-8 md:justify-start md:gap-10">
            <li className="text-[16px] text-[#262626]">
              <span className="font-semibold">
                {profile.postsCount.toLocaleString()}
              </span>{" "}
              posts
            </li>
            <li className="text-[16px] text-[#262626]">
              <span className="font-semibold">{profile.followersCount}</span>{" "}
              followers
            </li>
            <li className="text-[16px] text-[#262626]">
              <span className="font-semibold">
                {profile.followingCount.toLocaleString()}
              </span>{" "}
              following
            </li>
          </ul>

          <div className="hidden text-[14px] text-[#262626] md:block">
            <p className="font-semibold">{profile.fullName}</p>
            <p className="whitespace-pre-line">{profile.bio}</p>
            {profile.website && (
              <a
                href={`https://${profile.website}`}
                className="font-semibold text-[#00376B] hover:underline"
              >
                {profile.website}
              </a>
            )}
            {profile.followedBy && (
              <p className="mt-1 text-[14px] text-[#8E8E8E]">
                Followed by{" "}
                <span className="font-semibold text-[#262626]">
                  {profile.followedBy}
                </span>
              </p>
            )}
          </div>

          <div className="mt-4 md:hidden">
            <ProfileActions isOwnProfile={profile.isOwnProfile} />
          </div>

          <div className="mt-4 text-center text-[14px] text-[#262626] md:hidden">
            <p className="font-semibold">{profile.fullName}</p>
            <p className="whitespace-pre-line">{profile.bio}</p>
            {profile.website && (
              <a
                href={`https://${profile.website}`}
                className="font-semibold text-[#00376B] hover:underline"
              >
                {profile.website}
              </a>
            )}
            {profile.followedBy && (
              <p className="mt-1 text-[14px] text-[#8E8E8E]">
                Followed by{" "}
                <span className="font-semibold text-[#262626]">
                  {profile.followedBy}
                </span>
              </p>
            )}
          </div>
        </div>
      </header>

      <div className="mb-11 flex gap-8 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {profile.highlights.map((highlight) => (
          <button
            key={highlight.id}
            type="button"
            className="flex w-[77px] shrink-0 flex-col items-center gap-2"
          >
            <div className="size-[77px] overflow-hidden rounded-full border border-[#DBDBDB] bg-[#FAFAFA]">
              <Image
                src={highlight.image}
                alt={highlight.label}
                width={77}
                height={77}
                className="size-full object-cover"
              />
            </div>
            <span className="max-w-[77px] truncate text-[12px] text-[#262626]">
              {highlight.label}
            </span>
          </button>
        ))}
      </div>

      <div className="border-t border-[#DBDBDB]">
        <div className="flex justify-center gap-14">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`flex items-center gap-2 border-t px-1 py-3 text-[12px] font-semibold uppercase tracking-wider ${
                id === "posts"
                  ? "border-[#262626] text-[#262626]"
                  : "border-transparent text-[#8E8E8E]"
              }`}
            >
              <Icon className="size-3" strokeWidth={2} />
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1 md:gap-[3px]">
          {profile.posts.map((post) => (
            <button
              key={post.id}
              type="button"
              className="group relative aspect-square overflow-hidden bg-[#FAFAFA]"
            >
              <Image
                src={post.image}
                alt={`Post ${post.id} by ${profile.username}`}
                fill
                className="object-cover transition-opacity group-hover:opacity-90"
                sizes="(max-width: 768px) 33vw, 309px"
              />
              {post.isCarousel && (
                <LayoutGrid
                  className="absolute right-2 top-2 size-5 text-white drop-shadow"
                  strokeWidth={2}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
