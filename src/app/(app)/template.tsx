import { PageTransition } from "@/components/motion/page-transition";

// A template, unlike the layout, remounts on every navigation — which is
// what lets each screen animate in when you land on it. Sections nested a
// level deeper (exercises/[slug], train/history/[id]…) get their own
// template so moving within them animates too.
export default function AppTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
