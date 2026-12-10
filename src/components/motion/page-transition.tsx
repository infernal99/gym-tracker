import { ViewTransition } from "react";

// Wraps every screen (used from the route templates, which remount on each
// navigation). Navigating swaps the old screen out and the new one in as a
// short slide + fade; which way it slides comes from <html data-nav>, set by
// NavDirection. Nothing else (saving a set, a refresh) remounts a template,
// so those never animate the whole page.
//
// data-page also drives the staggered entrance of each screen's sections
// (see .page-stagger in globals.css).
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div data-page>{children}</div>
    </ViewTransition>
  );
}
