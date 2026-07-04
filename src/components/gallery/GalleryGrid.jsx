import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "./Lightbox";

export default function GalleryGrid({ items }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 0.05}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="block w-full text-left focus-visible:outline-offset-4"
              aria-label={`Open photo: ${item.caption}`}
            >
              <PlaceholderImage seed={item.id} icon={ImageIcon} label={item.category} aspect="aspect-square" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
