import { Compass } from "lucide-react";
import Button from "@/components/ui/Button";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-gold">
        <Compass size={26} aria-hidden="true" />
      </span>
      <h1 className="mt-6 font-display text-3xl font-semibold text-mist">Off the trail</h1>
      <p className="mt-3 text-mist/60">This page doesn't exist. Let's get you back to solid ground.</p>
      <Button to="/" className="mt-8">
        Back to home
      </Button>
    </div>
  );
}
