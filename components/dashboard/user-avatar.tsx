import Image from "next/image";

import { cn } from "@/lib/utils";

const avatarColors = [
  "bg-gradient-to-br from-[#FFDC80] via-[#F77737] to-[#E1306C]",
  "bg-gradient-to-br from-[#833AB4] via-[#C13584] to-[#E1306C]",
  "bg-gradient-to-br from-[#405DE6] via-[#5851DB] to-[#833AB4]",
  "bg-gradient-to-br from-[#74C476] via-[#34A853] to-[#0095F6]",
];

function getColorIndex(value: string) {
  return value.charCodeAt(0) % avatarColors.length;
}

const sizeClasses = {
  xs: "size-6 text-[10px]",
  sm: "size-6 text-[10px]",
  md: "size-8 text-xs",
  lg: "size-14 text-base",
  story: "size-[66px] text-lg",
} as const;

const sizePixels = {
  xs: 24,
  sm: 24,
  md: 32,
  lg: 56,
  story: 66,
} as const;

export function UserAvatar({
  username,
  size = "md",
  variant = "gradient",
  src,
  className,
}: {
  username: string;
  size?: keyof typeof sizeClasses;
  variant?: "gradient" | "placeholder";
  src?: string;
  className?: string;
}) {
  const initial = username.charAt(0).toUpperCase();

  if (variant === "placeholder") {
    return (
      <div
        className={cn(
          "shrink-0 rounded-full bg-[#EFEFEF]",
          sizeClasses[size],
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  if (src) {
    const pixelSize = sizePixels[size];

    return (
      <div
        className={cn(
          "shrink-0 overflow-hidden rounded-full ring-1 ring-black/5",
          sizeClasses[size],
          className,
        )}
      >
        <Image
          src={src}
          alt={username}
          width={pixelSize}
          height={pixelSize}
          className="size-full object-cover"
        />
      </div>
    );
  }

  const colorClass = avatarColors[getColorIndex(username)];

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold text-white ring-1 ring-black/5",
        colorClass,
        sizeClasses[size],
        className,
      )}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}
