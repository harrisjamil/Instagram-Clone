import { ChevronDown } from "lucide-react";

const footerLinks = [
  "Meta",
  "About",
  "Blog",
  "Jobs",
  "Help",
  "API",
  "Privacy",
  "Terms",
  "Locations",
  "Instagram Lite",
  "Contact Uploading & Non-Users",
  "Meta Verified",
];

export function InstagramFooter({
  showCopyright = false,
}: {
  showCopyright?: boolean;
}) {
  return (
    <footer className="border-t px-6 py-5">
      <nav className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-3 gap-y-1">
        {footerLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs text-[#8E8E8E] hover:underline"
          >
            {link}
          </a>
        ))}
      </nav>

      {showCopyright && (
        <div className="mx-auto mt-4 flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#8E8E8E]">
          <button
            type="button"
            className="inline-flex items-center gap-0.5 hover:underline"
          >
            English
            <ChevronDown className="size-3" />
          </button>
          <span>© 2024 Instagram from Meta</span>
        </div>
      )}
    </footer>
  );
}
