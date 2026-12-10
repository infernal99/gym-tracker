import type { Icon } from "@phosphor-icons/react";
// The SSR build: no React context needed, so the same icons render from
// server and client components alike. Phosphor rather than Lucide here
// because it ships a filled weight of every glyph — the selected tab gets
// the solid version, the way iOS tab bars do.
import {
  Barbell,
  ChartBar,
  ClockCounterClockwise,
  House,
  ListChecks,
  Sparkle,
  Star,
  Trophy,
  User,
  Users,
  UsersThree,
} from "@phosphor-icons/react/ssr";

export type NavLink = {
  href: string;
  label: string;
  icon: Icon;
};

// Objetivos, Peso and Retos are deliberately left out: nobody used them,
// and the menu read as cluttered. The routes still exist; they just aren't
// linked anywhere. Re-add an entry here to bring one back.
//
// Full nav — source list for the bottom tab bar and the header's "Más"
// overflow menu, both resolved per-user from this master list.
export const navLinks: NavLink[] = [
  { href: "/dashboard", label: "Hoy", icon: House },
  { href: "/ai", label: "Gym Tracker AI", icon: Sparkle },
  { href: "/my-routine", label: "Mi rutina", icon: Star },
  { href: "/routines", label: "Rutinas", icon: ListChecks },
  { href: "/train/history", label: "Historial", icon: ClockCounterClockwise },
  { href: "/stats", label: "Estadísticas", icon: ChartBar },
  { href: "/exercises", label: "Ejercicios", icon: Barbell },
  { href: "/achievements", label: "Logros", icon: Trophy },
  { href: "/friends", label: "Amigos", icon: Users },
  { href: "/groups", label: "Grupos", icon: UsersThree },
  { href: "/profile", label: "Perfil", icon: User },
];

// Default bottom tab bar — keeps it to 5 tabs so it stays usable on a
// phone-width frame. Users can swap which 5 show (Ajustes → personalizar
// barra inferior); this is only the fallback for accounts that haven't
// customized it (profiles.bottom_nav_links defaults to these same hrefs).
export const DEFAULT_BOTTOM_NAV_HREFS = [
  "/dashboard",
  "/routines",
  "/exercises",
  "/train/history",
  "/profile",
];

export const BOTTOM_NAV_SLOT_COUNT = DEFAULT_BOTTOM_NAV_HREFS.length;

// Turns a user's chosen hrefs into the actual link objects, in the master
// navLinks order. Falls back to the default set if anything is missing or
// malformed (e.g. an href that no longer exists).
export function resolveBottomNavLinks(hrefs: string[]): NavLink[] {
  // Drop hrefs that are no longer in the nav (e.g. a hidden section someone
  // had pinned) and top the bar back up from the defaults, so one stale
  // entry doesn't throw away the rest of the user's choice.
  const known = new Set(navLinks.map((link) => link.href));
  const chosen = hrefs.filter((href) => known.has(href));
  for (const href of DEFAULT_BOTTOM_NAV_HREFS) {
    if (chosen.length >= BOTTOM_NAV_SLOT_COUNT) break;
    if (!chosen.includes(href)) chosen.push(href);
  }
  const set = new Set(chosen.slice(0, BOTTOM_NAV_SLOT_COUNT));
  return navLinks.filter((link) => set.has(link.href));
}
