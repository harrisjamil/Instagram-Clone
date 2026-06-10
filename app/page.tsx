import { HeroSection } from "@/components/instagram/hero-section";
import { InstagramFooter } from "@/components/instagram/footer";
import { LoginCard } from "@/components/instagram/login-card";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col lg:flex-row">
        <div className="hidden lg:flex flex-[1.4] flex-col border-r border-[#DBDBDB] px-12 xl:px-20 py-10">
          <HeroSection />
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-12 lg:py-0">
          <LoginCard />
        </div>
      </div>

      <InstagramFooter />
    </div>
  );
}
