'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Package, X } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import { optimizeCloudinaryUrl } from '@/lib/utils/images';
import type { ProductImage } from '@/types/database';

export default function ProductGallery({
  images,
  productName,
}: {
  images: ProductImage[];
  productName: string;
}) {
  // La DB tiene filas duplicadas de product_images (mismo URL); la UI no las muestra dos veces.
  const sorted = [...images]
    .sort((a, b) => a.display_order - b.display_order)
    .filter((image, index, all) => all.findIndex((other) => other.image_url === image.image_url) === index);
  const primaryIndex = sorted.findIndex((image) => image.is_primary);
  const [selectedIndex, setSelectedIndex] = useState(primaryIndex >= 0 ? primaryIndex : 0);
  const [isOpen, setIsOpen] = useState(false);
  const current = sorted[selectedIndex];

  const showPrevious = () => {
    setSelectedIndex((index) => (index - 1 + sorted.length) % sorted.length);
  };
  const showNext = () => {
    setSelectedIndex((index) => (index + 1) % sorted.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((index) => (index - 1 + sorted.length) % sorted.length);
      }
      if (event.key === 'ArrowRight') {
        setSelectedIndex((index) => (index + 1) % sorted.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, sorted.length]);

  if (sorted.length === 0) {
    return (
      <div className="aspect-square bg-white/5 flex items-center justify-center">
        <Package size={48} className="text-white/20" />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Ampliar imagen de ${productName}`}
          className="relative block aspect-square w-full overflow-hidden border border-white/10 bg-brutal-black"
        >
          <SafeImage
            src={optimizeCloudinaryUrl(current.image_url)}
            alt={current.alt_text ?? productName}
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </button>

        {sorted.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {sorted.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ver imagen ${index + 1} de ${productName}`}
                aria-current={index === selectedIndex}
                className={`relative h-20 w-20 flex-shrink-0 overflow-hidden border-2 transition-colors ${
                  index === selectedIndex
                    ? 'border-neon-green'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <SafeImage
                  src={optimizeCloudinaryUrl(image.image_url)}
                  alt={image.alt_text ?? `${productName} ${index + 1}`}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada de ${productName}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar imagen"
            className="absolute right-4 top-4 z-10 p-3 text-white/70 hover:text-white transition-colors"
          >
            <X size={28} />
          </button>

          {sorted.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Imagen anterior"
              className="absolute left-4 z-10 p-3 text-white/70 hover:text-white transition-colors"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <SafeImage
              src={optimizeCloudinaryUrl(current.image_url)}
              alt={current.alt_text ?? productName}
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {sorted.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Imagen siguiente"
              className="absolute right-4 z-10 p-3 text-white/70 hover:text-white transition-colors"
            >
              <ChevronRight size={32} />
            </button>
          )}

          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-white/50 tabular-nums">
            {selectedIndex + 1} / {sorted.length}
          </span>
        </div>
      )}
    </>
  );
}
