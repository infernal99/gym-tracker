import { ViewTransition } from "react";

// Shown the moment you tap a tab, while the server renders the page. Without
// it the previous screen just sat there for the length of every database
// round trip, which read as the app not reacting to the tap at all. When the
// real content arrives the placeholder fades out under it rather than
// vanishing in one frame.
export default function AppLoading() {
  return (
    <ViewTransition exit="skeleton-out" default="none">
      <div aria-busy="true" aria-label="Cargando" className="space-y-4">
        <div className="shimmer h-8 w-40 rounded-lg" />
        <div className="shimmer h-40 rounded-3xl" />
        <div className="grid grid-cols-2 gap-2.5">
          <div className="shimmer h-20 rounded-xl" />
          <div className="shimmer h-20 rounded-xl" />
        </div>
        <div className="shimmer h-28 rounded-2xl" />
      </div>
    </ViewTransition>
  );
}
