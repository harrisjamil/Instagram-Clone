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
  "Popular",
  "Instagram Lite",
  "Meta AI",
  "Threads",
  "Contact Uploading & Non-Users",
  "Meta Verified",
];

export function InstagramFooter() {
  return (
    <footer className="px-6 py-5 border-t">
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
    </footer>
  );
}
