import Image from "next/image";
import { cn } from "@/lib/utils";
import { GABRIEL_PHOTO, GABRIEL_PHOTO_ALT } from "@/data/site-content";

interface GabrielPhotoProps {
  /** Valor do atributo `sizes` do next/image, conforme a largura de cada uso. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Retrato do Gabriel em moldura 4:5. A foto vem de GABRIEL_PHOTO (data/site-content.ts)
 * e é recortada de cima (object-top) para manter o rosto sempre à vista.
 */
export function GabrielPhoto({ sizes, priority = false, className }: GabrielPhotoProps) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#14141A]",
        className
      )}
    >
      <Image
        src={GABRIEL_PHOTO}
        alt={GABRIEL_PHOTO_ALT}
        fill
        sizes={sizes}
        priority={priority}
        quality={80}
        className="object-cover object-top"
      />
    </div>
  );
}
