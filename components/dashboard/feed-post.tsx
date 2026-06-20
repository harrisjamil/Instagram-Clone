"use client";

import Image from "next/image";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react";

type FeedPostProps = {
  username: string;
  verified?: boolean;
  timeAgo: string;
  image: string;
  avatar: string;
  likes: string;
  caption: string;
  carousel?: boolean;
};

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

export function FeedPost({
  username,
  verified,
  timeAgo,
  image,
  avatar,
  likes,
  caption,
  carousel,
}: FeedPostProps) {
  return (
    <article className="mb-4 border-b border-[#EFEFEF] pb-5 md:mb-6">
      <header className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-8 overflow-hidden rounded-full ring-1 ring-black/5">
            <Image
              src={avatar}
              alt={username}
              width={32}
              height={32}
              className="size-full object-cover"
            />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[14px] font-semibold text-[#262626]">
              {username}
            </span>
            {verified && <VerifiedBadge />}
            <span className="text-[14px] text-[#8E8E8E]">• {timeAgo}</span>
          </div>
        </div>
        <button
          type="button"
          className="text-[#262626] hover:opacity-70"
          aria-label="More options"
        >
          <MoreHorizontal className="size-5" />
        </button>
      </header>

      <div className="relative aspect-square overflow-hidden bg-[#FAFAFA]">
        <Image
          src={image}
          alt={`Post by ${username}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 630px"
          priority
        />
        {carousel && (
          <>
            <button
              type="button"
              className="absolute left-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-[0_0_5px_rgba(0,0,0,0.15)] hover:bg-white"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-4 text-[#262626]" />
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-[0_0_5px_rgba(0,0,0,0.15)] hover:bg-white"
              aria-label="Next image"
            >
              <ChevronRight className="size-4 text-[#262626]" />
            </button>
          </>
        )}
      </div>

      <div className="mt-3">
        <div className="mb-2 flex items-center gap-4">
          <button type="button" aria-label="Like">
            <Heart className="size-6 text-[#262626]" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Comment">
            <MessageCircle className="size-6 text-[#262626]" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Share">
            <Send className="size-6 text-[#262626]" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Save" className="ml-auto">
            <Bookmark className="size-6 text-[#262626]" strokeWidth={1.5} />
          </button>
        </div>
        <p className="text-[14px] font-semibold text-[#262626]">{likes} likes</p>
        <p className="mt-1 text-[14px] text-[#262626]">
          <span className="font-semibold">{username}</span> {caption}
        </p>
      </div>
    </article>
  );
}
