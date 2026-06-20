import { FeedPost } from "./feed-post";
import { MobileBottomNav, MobileTopBar } from "./mobile-bottom-nav";
import { SidebarNav } from "./sidebar-nav";
import { StoriesBar } from "./stories-bar";
import { SuggestionsPanel } from "./suggestions-panel";
import { feedPosts } from "./mock-data";

type DashboardShellProps = {
  username: string;
  fullName: string;
};

export function DashboardShell({ username, fullName }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-white md:pl-[72px] xl:pl-[244px]">
      <SidebarNav username={username} />
      <MobileTopBar />

      <main className="mx-auto max-w-[935px] px-4 pb-20 pt-4 md:pb-16 md:pt-8">
        <div className="flex justify-center gap-8 lg:justify-end lg:gap-[64px]">
          <div className="w-full max-w-[630px] flex-1">
            <StoriesBar />
            {feedPosts.map((post) => (
              <FeedPost key={post.id} {...post} />
            ))}
          </div>

          <SuggestionsPanel username={username} fullName={fullName} />
        </div>
      </main>

      <MobileBottomNav username={username} />
    </div>
  );
}
