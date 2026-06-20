import { MobileBottomNav, MobileTopBar } from "@/components/dashboard/mobile-bottom-nav";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { ProfileView } from "@/components/profile/profile-view";
import type { ProfileData } from "@/lib/profile-data";

type ProfileShellProps = {
  profile: ProfileData;
  currentUsername: string;
};

export function ProfileShell({ profile, currentUsername }: ProfileShellProps) {
  return (
    <div className="min-h-screen bg-white md:pl-[72px] xl:pl-[244px]">
      <SidebarNav username={currentUsername} activePath={`/${profile.username}`} />
      <MobileTopBar />

      <main>
        <ProfileView profile={profile} />
      </main>

      <MobileBottomNav
        username={currentUsername}
        activePath={`/${profile.username}`}
      />
    </div>
  );
}
