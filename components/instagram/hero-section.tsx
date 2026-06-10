import Image from "next/image";

import { InstagramLogo } from "./instagram-logo";

const mainStory = {
  src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=320&h=480&fit=crop",
  alt: "Friends taking a selfie",
};

const sideStories = [
  {
    src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=300&fit=crop",
    alt: "Friend portrait",
    className: "left-[8%] top-[18%] -rotate-12 scale-90",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=300&fit=crop",
    alt: "Close friend",
    className: "right-[6%] top-[22%] rotate-12 scale-90",
  },
];

const floatingStories = [
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop",
    alt: "Story reaction",
    className: "left-[22%] bottom-[28%] -rotate-6",
    size: 72,
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
    alt: "Friend moment",
    className: "right-[20%] bottom-[32%] rotate-6",
    size: 64,
  },
];

export function HeroSection() {
  return (
    <section className="flex flex-col h-full">
      <InstagramLogo className="h-[96px] w-[96px] shrink-0" />

      <div className="flex flex-1 flex-col items-center justify-center mt-6">
        <h1 className="text-center text-[2.8vw] xl:text-[2.8vw] text-[#262626]">
          See everyday moments from your{" "} <br />
          <span className="bg-gradient-to-r from-[#FF3040] via-[#E1306C] to-[#A107FF] bg-clip-text text-transparent font-bold">
            close friends.
          </span>
        </h1>

        <div className="relative w-full max-w-[480px] h-[400px]">
          {sideStories.map((story) => (
            <div
              key={story.src}
              className={`absolute z-10 overflow-hidden rounded-[1.25rem] border-[3px] border-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${story.className}`}
              style={{ width: 130, height: 210 }}
            >
              <Image
                src={story.src}
                alt={story.alt}
                width={130}
                height={210}
                className="h-full w-full object-cover"
              />
            </div>
          ))}

          <div
            className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.5rem] border-[4px] border-white shadow-[0_12px_32px_rgba(0,0,0,0.15)]"
            style={{ width: 200, height: 320 }}
          >
            <Image
              src={mainStory.src}
              alt={mainStory.alt}
              width={200}
              height={320}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          {floatingStories.map((story) => (
            <div
              key={story.src}
              className={`absolute z-30 overflow-hidden rounded-2xl border-2 border-white shadow-md ${story.className}`}
              style={{ width: story.size, height: story.size }}
            >
              <Image
                src={story.src}
                alt={story.alt}
                width={story.size}
                height={story.size}
                className="h-full w-full object-cover"
              />
            </div>
          ))}

          <div className="absolute left-[14%] top-[30%] z-40 drop-shadow-lg">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path
                d="M18 32.5c8.5-6.5 14-11.2 14-17.5C32 9.5 26.5 5 18 5S4 9.5 4 15c0 6.3 5.5 11 14 17.5z"
                fill="url(#heart-gradient)"
              />
              <defs>
                <linearGradient id="heart-gradient" x1="4" y1="5" x2="32" y2="32">
                  <stop stopColor="#FF6B6B" />
                  <stop stopColor="#EE0979" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="absolute right-[18%] top-[14%] z-40 rounded-2xl bg-white px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.1)] text-xl">
            <span aria-hidden="true">😍</span>
            <span className="ml-1" aria-hidden="true">🔥</span>
          </div>

          <div className="absolute right-[12%] bottom-[22%] z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#1ED760] text-lg font-bold text-white shadow-md">
            ★
          </div>
        </div>
      </div>
    </section>
  );
}
