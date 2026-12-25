import { Minus, Plus, X, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS, PRODUCTS, Product, formatINR } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (productId: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
  onAddToBag,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#E5DFD3] grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#FAF9F6]/90 text-[#1C1917] hover:bg-[#F3F0E8] border border-[#E5DFD3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Product photograph */}
        <div className="bg-[#F3F0E8] flex items-stretch min-h-[280px] md:min-h-[460px]">
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={`${product.name} — ${product.sizeLabel}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous purchase details */}
        <div className="p-6 sm:p-9 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="space-y-2 pr-8">
              <p className="text-xs font-medium tracking-wide text-[#5C564F]">
                {BUSINESS.brand} <span aria-hidden="true">·</span> {product.subtitle}
              </p>
              <h2
                id="product-modal-title"
                className="font-display text-3xl sm:text-[34px] leading-tight font-semibold text-[#1C1917]"
              >
                {product.name}
              </h2>
              <p className="text-2xl font-medium text-[#1C1917] tabular-nums">
                {formatINR(product.price)}
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-[#5C564F]">{product.description}</p>

            {/* Variant switcher */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#5C564F]">Select Pack Size</span>
              <div className="grid grid-cols-3 gap-2">
                {PRODUCTS.map((variant) => {
                  const active = variant.id === product.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onSelectProduct(variant)}
                      className={`py-2.5 px-3 text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F] ${
                        active
                          ? 'bg-[#1E3A2F] text-[#FAF9F6] border-[#1E3A2F]'
                          : 'bg-white text-[#1C1917] border-[#E5DFD3] hover:border-[#8C6213]'
                      }`}
                    >
                      {variant.sizeLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E5DFD3] space-y-2 text-sm text-[#5C564F]">
              <p className="text-[#1C1917] font-medium">Key Details</p>
              <ul className="space-y-1.5">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#8C6213] select-none" aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 text-xs text-[#5C564F]">
                Packaging: {product.packagingNote}.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E5DFD3]">
            <div className="flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[#E5DFD3] bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-medium text-[#1C1917] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(product.id, quantity);
                  onClose();
                }}
                className="flex-1 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors rounded-sm whitespace-nowrap tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6213]"
              >
                Add to Bag — {formatINR(product.price * quantity)}
              </button>
            </div>

            <a
              href={BUSINESS.phoneHref}
              className="flex items-center justify-center gap-2 py-2 text-xs font-medium text-[#5C564F] hover:text-[#1C1917] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bulk or wholesale enquiry? Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
