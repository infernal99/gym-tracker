import { resolveBottomNavLinks } from "@/components/nav/links";
import { redirect } from "next/navigation";
import { requireProfile } from "@/lib/services/profile";
import { MobileNav } from "@/components/nav/mobile-nav";
import { UserMenu } from "@/components/nav/user-menu";
import { AppLogo } from "@/components/app-logo";
import { NavDirection } from "@/components/motion/nav-direction";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireProfile();

  if (!profile.onboarding_completed) {
    redirect("/onboarding");
  }

  return (
    <div className="min-h-svh md:flex md:min-h-svh md:items-center md:justify-center md:bg-surface md:p-6">
      <div className="flex min-h-svh w-full flex-col bg-background md:h-[880px] md:max-h-[92svh] md:min-h-0 md:w-[430px] md:overflow-hidden md:rounded-[2.5rem] md:border md:shadow-2xl">
        <header
          // Named so page transitions leave it standing still (globals.css).
          style={{ viewTransitionName: "app-header" }}
          className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] bg-black/80 px-4 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <AppLogo size={32} />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">Gym Tracker</span>
          </div>
          <UserMenu
            displayName={profile.display_name}
            username={profile.username}
            avatarUrl={profile.avatar_url}
            bottomNavHrefs={resolveBottomNavLinks(profile.bottom_nav_links).map((l) => l.href)}
          />
        </header>
        <main
          // The box the page transitions are clipped to (globals.css), so a
          // sliding screen never paints over the header, the tab bar or —
          // on desktop — outside the phone frame.
          style={{ viewTransitionName: "app-main" }}
          className="flex-1 overflow-y-auto px-4 pb-6 pt-6">{children}</main>
        <MobileNav hrefs={resolveBottomNavLinks(profile.bottom_nav_links).map((l) => l.href)} />
      </div>
      <NavDirection />
    </div>
  );
}
