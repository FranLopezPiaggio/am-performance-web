'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, MessageCircle, Minus, Plus, ShoppingCart } from 'lucide-react';
import ProductGallery from './ProductGallery';
import { useCart } from '@/context/CartContext';
import { getProductImage } from '@/lib/utils/images';
import { getWhatsAppUrlSafe } from '@/lib/whatsapp/service';
import type { ProductVariant, ProductWithVariants } from '@/types/database';

export default function ProductDetailClient({
  product,
}: {
  product: ProductWithVariants;
}) {
  const { addToCart } = useCart();
  const activeVariants = product.variants.filter((variant) => variant.is_active);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    activeVariants[0]?.id ?? null,
  );
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    activeVariants.find((variant) => variant.id === selectedVariantId) ??
    activeVariants[0] ??
    null;
  // El stock solo se respeta cuando el admin lo administra (al menos una variante con stock > 0).
  // Con inventario sin cargar, la orden se procesa por WhatsApp igual que el quick-add de la card.
  const tracksStock = activeVariants.some((variant) => variant.stock > 0);
  const stock = selectedVariant?.stock ?? 0;
  const outOfStock = tracksStock && selectedVariant != null && stock <= 0;
  const maxQuantity = stock > 0 ? stock : 99;
  const safeQuantity = Math.min(quantity, maxQuantity);
  const canAdd = Boolean(selectedVariant) && !outOfStock;

  const primaryImage =
    product.images.find((image) => image.is_primary)?.image_url ??
    product.images[0]?.image_url ??
    null;

  const handleAddToCart = () => {
    if (!selectedVariant || !canAdd) return;

    addToCart(
      {
        id: product.id,
        variantId: selectedVariant?.id,
        name: product.name,
        price: selectedVariant?.price ?? 0,
        image: getProductImage(product.name, primaryImage),
        category: product.category.name,
        immediatelyAvailable: true,
        delivery_lead_days: null,
      },
      safeQuantity,
    );
  };

  const whatsappUrl = getWhatsAppUrlSafe(
    `Hola, quiero consultar por ${product.name}${
      selectedVariant ? ` (${selectedVariant.variant_name})` : ''
    }.`,
    `Consulta: ${product.name}`,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-24">
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-white/40 mb-8">
        <Link href="/catalogo" className="hover:text-neon-green transition-colors">
          Catálogo
        </Link>
        <span>/</span>
        <Link
          href={`/catalogo?categoria=${product.category.slug}`}
          className="hover:text-neon-green transition-colors"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-white/80">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
              {product.category.name}
            </span>
            {product.line && (
              <>
                <span className="text-white/20">|</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                  {product.line.name}
                </span>
              </>
            )}
          </div>

          <h1 className="text-5xl md:text-6xl font-display uppercase tracking-tighter leading-[1]">
            {product.name}
          </h1>

          {product.short_description && (
            <p className="text-white/60 text-sm leading-relaxed uppercase tracking-wider">
              {product.short_description}
            </p>
          )}

          <div className="border-y border-white/10 py-6">
            <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">
              Precio
            </p>
            <p className="text-3xl md:text-4xl font-display uppercase tracking-tighter">
              A consultar
            </p>
            <p className="text-white/50 text-sm mt-2">
              Te pasamos el presupuesto por WhatsApp al confirmar la orden.
            </p>
          </div>

          {activeVariants.length > 1 && (
            <VariantSelector
              variants={activeVariants}
              selectedId={selectedVariant?.id ?? null}
              showStock={tracksStock}
              onSelect={(id) => {
                setSelectedVariantId(id);
                setQuantity(1);
              }}
            />
          )}

          <div className="flex flex-wrap items-stretch gap-3">
            <div className="flex items-center border border-white/20">
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                disabled={safeQuantity <= 1}
                aria-label="Restar cantidad"
                className="p-4 text-white/60 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-bold tabular-nums">{safeQuantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.min(maxQuantity, current + 1))}
                disabled={safeQuantity >= maxQuantity}
                aria-label="Sumar cantidad"
                className="p-4 text-white/60 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAdd}
              className="flex-1 min-w-[220px] bg-neon-green text-brutal-black px-6 py-4 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={20} />
              {canAdd ? 'Agregar al carrito' : 'Sin stock'}
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn-outline flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            Consultar por WhatsApp
          </a>

          <div className="border-t border-white/10 pt-6">
            <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-4">
              Descripción
            </p>
            <p className="text-white/70 text-sm leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {product.disciplines.length > 0 && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-3">
                Disciplinas
              </p>
              <div className="flex flex-wrap gap-2">
                {product.disciplines.map((discipline) => (
                  <span
                    key={discipline}
                    className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-white/20 text-white/60"
                  >
                    {discipline}
                  </span>
                ))}
              </div>
            </div>
          )}

          <Link
            href="/catalogo"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-neon-green transition-colors mt-4"
          >
            <ChevronLeft size={14} />
            Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}

function VariantSelector({
  variants,
  selectedId,
  showStock,
  onSelect,
}: {
  variants: ProductVariant[];
  selectedId: string | null;
  showStock: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-3">
        Presentación
      </p>
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelect(variant.id)}
              className={`px-6 py-3 text-sm font-bold uppercase tracking-wider border transition-colors ${
                isSelected
                  ? 'bg-neon-green text-brutal-black border-neon-green'
                  : 'bg-transparent text-white/60 border-white/20 hover:border-white/40 hover:text-white'
              }`}
            >
              {variant.variant_name}
              {showStock && variant.stock <= 0 && (
                <span className="block text-[10px] font-normal opacity-60">Sin stock</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
