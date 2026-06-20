import Image from "next/image";

import { heroImages } from "@/lib/image-urls";
import { InstagramLogo } from "./instagram-logo";

const sideStories = [
  {
    src: heroImages.sideLeft,
    alt: "Friend portrait",
    className: "left-[4%] top-[16%] -rotate-12 sm:left-[8%] sm:top-[18%]",
  },
  {
    src: heroImages.sideRight,
    alt: "Close friend",
    className: "right-[2%] top-[20%] rotate-12 sm:right-[6%] sm:top-[22%]",
  },
];

const floatingStories = [
  {
    src: heroImages.floatLeft,
    alt: "Story reaction",
    className: "left-[18%] bottom-[26%] -rotate-6 sm:left-[22%] sm:bottom-[28%]",
    sizeClass: "size-14 sm:size-[72px]",
  },
  {
    src: heroImages.floatRight,
    alt: "Friend moment",
    className: "right-[16%] bottom-[30%] rotate-6 sm:right-[20%] sm:bottom-[32%]",
    sizeClass: "size-12 sm:size-16",
  },
];

export function HeroSection() {
  return (
    <section className="flex h-full flex-col">
      <InstagramLogo className="h-16 w-16 shrink-0 sm:h-20 sm:w-20 xl:h-24 xl:w-24" />

      <div className="mt-4 flex flex-1 flex-col items-center justify-center sm:mt-6">
        <h1 className="text-center text-xl text-[#262626] sm:text-2xl xl:text-[2.8vw]">
          See everyday moments from your <br />
          <span className="bg-gradient-to-r from-[#FF3040] via-[#E1306C] to-[#A107FF] bg-clip-text font-bold text-transparent">
            close friends.
          </span>
        </h1>

        <div className="relative mx-auto mt-6 aspect-[6/5] w-full max-w-[480px] sm:mt-8">
          {sideStories.map((story) => (
            <div
              key={story.src}
              className={`absolute w-[26%] max-w-[130px] ${story.className}`}
            >
              <div className="relative aspect-[13/21] w-full overflow-hidden rounded-[1.25rem] border-[3px] border-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                <Image
                  src={story.src}
                  alt={story.alt}
                  fill
                  sizes="130px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}

          <div className="absolute left-1/2 top-1/2 z-20 w-[42%] max-w-[200px] -translate-x-1/2 -translate-y-1/2">
            <div className="relative aspect-[5/8] w-full overflow-hidden rounded-[1.5rem] border-4 border-white shadow-[0_12px_32px_rgba(0,0,0,0.15)]">
              <Image
                src={heroImages.main}
                alt="Friends taking a selfie"
                fill
                sizes="200px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {floatingStories.map((story) => (
            <div
              key={story.src}
              className={`absolute z-30 ${story.className} ${story.sizeClass}`}
            >
              <div className="relative size-full overflow-hidden rounded-2xl border-2 border-white shadow-md">
                <Image
                  src={story.src}
                  alt={story.alt}
                  fill
                  sizes="72px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}

          <div className="absolute left-[12%] top-[28%] z-40 drop-shadow-lg sm:left-[14%] sm:top-[30%]">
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

          <div className="absolute right-[14%] top-[12%] z-40 rounded-2xl bg-white px-3 py-2 text-lg shadow-[0_4px_16px_rgba(0,0,0,0.1)] sm:right-[18%] sm:top-[14%] sm:text-xl">
            <span aria-hidden="true">😍</span>
            <span className="ml-1" aria-hidden="true">
              🔥
            </span>
          </div>

          <div className="absolute bottom-[20%] right-[8%] z-40 flex size-10 items-center justify-center rounded-full bg-[#1ED760] text-base font-bold text-white shadow-md sm:bottom-[22%] sm:right-[12%] sm:size-11 sm:text-lg">
            ★
          </div>
        </div>
      </div>
    </section>
  );
}
