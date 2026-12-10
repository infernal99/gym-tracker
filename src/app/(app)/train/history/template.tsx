import { PageTransition } from "@/components/motion/page-transition";

// Remounts when moving between this section's own screens, so those
// navigations slide like the top-level ones (see (app)/template.tsx).
export default function SectionTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
