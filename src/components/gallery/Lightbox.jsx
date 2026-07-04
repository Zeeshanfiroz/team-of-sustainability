import { useEffect } from "react";
import { X } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { Image as ImageIcon } from "lucide-react";

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void-deep/90 p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-mist hover:bg-white/20"
        aria-label="Close"
      >
        <X size={20} />
      </button>
      <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <PlaceholderImage seed={item.id} icon={ImageIcon} label={item.category} aspect="aspect-[4/3]" />
        <p className="mt-4 text-center text-sm text-mist/70">{item.caption}</p>
      </div>
    </div>
  );
}
