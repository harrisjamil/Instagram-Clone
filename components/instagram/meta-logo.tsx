import Image from "next/image";

import { cn } from "@/lib/utils";

export function MetaLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/meta-logo-blue.svg"
      alt="Meta"
      width={62}
      height={12}
      className={cn("h-3 w-auto", className)}
      priority
    />
  );
}
