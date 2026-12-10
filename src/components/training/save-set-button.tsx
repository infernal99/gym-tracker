"use client";

import { useFormStatus } from "react-dom";
import { Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// The set's submit button. While the save is in flight it says so (and
// can't be double-tapped); a tiny buzz on phones that support it confirms
// the tap landed even before the screen updates.
export function SaveSetButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      onClick={() => navigator.vibrate?.(12)}
      className="w-full duration-fast active:scale-[0.97] disabled:opacity-100"
    >
      {pending ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <Check className="h-4 w-4" />
      )}
      {pending ? "Guardando…" : label}
    </Button>
  );
}
