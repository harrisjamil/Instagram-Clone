import Image from "next/image";

import { stories } from "./mock-data";

function StoryRing({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-full bg-gradient-to-tr from-[#FEDA75] via-[#FA7E1E] via-[#D62976] to-[#962FBF] p-[2.5px]">
      <div className="rounded-full bg-white p-[2.5px]">{children}</div>
    </div>
  );
}

export function StoriesBar() {
  return (
    <div className="mb-4 overflow-hidden rounded-lg bg-white py-4 pl-4 md:mb-6">
      <div className="flex gap-4 overflow-x-auto pb-1 pr-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {stories.map((story) => (
          <button
            key={story.username}
            type="button"
            className="flex w-[69px] shrink-0 flex-col items-center gap-1"
          >
            <StoryRing>
              <div className="size-[56px] overflow-hidden rounded-full">
                <Image
                  src={story.image}
                  alt={story.username}
                  width={56}
                  height={56}
                  className="size-full object-cover"
                />
              </div>
            </StoryRing>
            <span className="max-w-[69px] truncate text-[12px] text-[#262626]">
              {story.username}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
