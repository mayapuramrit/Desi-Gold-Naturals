import { Minus, Plus, Trash2, X, MessageCircle, Phone, ArrowDown } from 'lucide-react';
import { useEffect } from 'react';
import {
  BUSINESS,
  CartEntry,
  PRODUCTS,
  buildWhatsAppUrl,
  formatBagSummary,
  formatINR,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface OrderBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  orderType: 'retail' | 'wholesale';
  onChangeOrderType: (type: 'retail' | 'wholesale') => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onAddItem: (productId: string) => void;
  onProceedToForm: () => void;
}

export function OrderBagDrawer({
  isOpen,
  onClose,
  items,
  orderType,
  onChangeOrderType,
  onUpdateQuantity,
  onRemoveItem,
  onAddItem,
  onProceedToForm,
}: OrderBagDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeItems = items
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      return product && entry.quantity > 0 ? { product, quantity: entry.quantity } : null;
    })
    .filter((entry): entry is { product: (typeof PRODUCTS)[number]; quantity: number } => entry !== null);

  const subtotal = activeItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const totalCount = activeItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const whatsappUrl = buildWhatsAppUrl(
    activeItems.length > 0
      ? formatBagSummary(items, orderType)
      : 'Hello Desi Gold Naturals, I would like to enquire about Mayapur Amrit Ghee.'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-bag-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[440px] h-full bg-[#FAF9F6] border-l border-[#E5DFD3] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5DFD3] flex items-center justify-between gap-4">
          <div>
            <h2
              id="order-bag-title"
              className="font-display text-2xl font-semibold text-[#1C1917]"
            >
              Order Bag
            </h2>
            <p className="text-xs text-[#5C564F] tabular-nums">
              {totalCount === 0
                ? 'No jars selected yet'
                : `${totalCount} ${totalCount === 1 ? 'jar' : 'jars'} selected`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="w-10 h-10 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Retail / Wholesale mode selector */}
        <div className="px-6 pt-5 pb-3">
          <div className="grid grid-cols-2 p-1 bg-[#F3F0E8] border border-[#E5DFD3]">
            <button
              type="button"
              onClick={() => onChangeOrderType('retail')}
              className={`py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                orderType === 'retail'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#5C564F] hover:text-[#1C1917]'
              }`}
            >
              Retail Order
            </button>
            <button
              type="button"
              onClick={() => onChangeOrderType('wholesale')}
              className={`py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                orderType === 'wholesale'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#5C564F] hover:text-[#1C1917]'
              }`}
            >
              Wholesale / Bulk
            </button>
          </div>
        </div>

        {/* Scrollable item list */}
        <div className="flex-1 overflow-y-auto px-6 py-3">
          {activeItems.length === 0 ? (
            <div className="py-8 space-y-6">
              <p className="text-sm leading-relaxed text-[#5C564F]">
                Select your preferred pack sizes of Mayapur Amrit Ghee to prepare a retail order or wholesale enquiry.
              </p>
              <div className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
                {PRODUCTS.map((product) => (
                  <div
                    key={product.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-14 h-14 bg-[#F3F0E8] shrink-0 overflow-hidden">
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackLabel={product.sizeLabel}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1C1917] truncate">
                          {product.subtitle}
                        </p>
                        <p className="text-sm text-[#5C564F] tabular-nums">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddItem(product.id)}
                      className="px-3.5 py-2 text-xs font-medium text-[#1E3A2F] border border-[#1E3A2F]/35 hover:bg-[#1E3A2F] hover:text-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DFD3]">
              {activeItems.map(({ product, quantity }) => (
                <div key={product.id} className="py-5 flex gap-4">
                  <div className="w-20 h-20 bg-[#F3F0E8] shrink-0 overflow-hidden">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackLabel={product.sizeLabel}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-[#1C1917]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#5C564F] tabular-nums">
                          {product.sizeLabel} <span aria-hidden="true">·</span>{' '}
                          {formatINR(product.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.subtitle} from order bag`}
                        className="p-1.5 text-[#5C564F] hover:text-[#1C1917] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E5DFD3] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease ${product.subtitle} quantity`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium text-[#1C1917] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase ${product.subtitle} quantity`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-[#1C1917] tabular-nums">
                        {formatINR(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer totals & actions */}
        <div className="p-6 border-t border-[#E5DFD3] bg-white space-y-4">
          {activeItems.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#5C564F]">
                  {orderType === 'wholesale' ? 'Indicative retail value' : 'Estimated subtotal'}
                </span>
                <span className="text-xl font-medium text-[#1C1917] tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <p className="text-xs text-[#5C564F]">
                {orderType === 'wholesale'
                  ? 'Final wholesale pricing and delivery charges across West Bengal will be confirmed directly.'
                  : 'Delivery charges and confirmation will be shared directly when you place your enquiry.'}
              </p>
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onProceedToForm}
              className="w-full min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#FAF9F6] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors rounded-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6213]"
            >
              <span>Complete Enquiry Form</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#1C1917] bg-[#F3F0E8] hover:bg-[#E7E1D3] border border-[#E5DFD3] transition-colors rounded-sm whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="w-full py-1.5 inline-flex items-center justify-center gap-2 text-xs font-medium text-[#5C564F] hover:text-[#1C1917] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
