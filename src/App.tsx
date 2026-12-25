import { ArrowRight, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EnquirySection } from './components/EnquirySection';
import { Header } from './components/Header';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ResilientImage } from './components/ResilientImage';
import { ReviewsSection } from './components/ReviewsSection';
import {
  BUSINESS,
  CartEntry,
  EDITORIAL_IMAGE,
  HERO_IMAGE,
  PRODUCTS,
  Product,
  QUALITY_PILLARS,
  RATING_SUMMARY,
  formatINR,
} from './data/catalog';

const STORAGE_KEY = 'dgn_order_bag_v1';

function loadInitialBag(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartEntry =>
        typeof entry?.productId === 'string' &&
        typeof entry?.quantity === 'number' &&
        entry.quantity > 0 &&
        PRODUCTS.some((p) => p.id === entry.productId)
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [bagItems, setBagItems] = useState<CartEntry[]>(loadInitialBag);
  const [orderType, setOrderType] = useState<'retail' | 'wholesale'>('retail');
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const bagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToBag = (productId: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId, quantity: Math.min(99, quantity) }];
    });

    setToastMessage(`Added ${quantity} × ${product.subtitle} to Order Bag`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (!existing) {
        return delta > 0 ? [...prev, { productId, quantity: delta }] : prev;
      }
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      return prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(99, nextQty) }
          : item
      );
    });
  };

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleProceedToForm = () => {
    setIsBagOpen(false);
    const el = document.getElementById('wholesale');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getProductQty = (productId: string) =>
    bagItems.find((entry) => entry.productId === productId)?.quantity ?? 0;

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#1C1917] flex flex-col">
      <Header bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="border-b border-[#E5DFD3]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left typography column */}
              <div className="lg:col-span-6 flex flex-col justify-center gap-7">
                <div className="space-y-4">
                  <p className="text-sm font-medium text-[#8C6213]">
                    Presenting {BUSINESS.productLine}
                  </p>
                  <h1 className="font-display text-[clamp(2.8rem,5vw,4.5rem)] leading-[1.04] font-semibold tracking-tight text-[#1C1917]">
                    Pure Taste. Golden Tradition.
                  </h1>
                  <p className="text-base sm:text-[17px] leading-[1.65] text-[#5C564F] max-w-[48ch]">
                    Bring home the goodness of quality Desi Cow Ghee with Mayapur Amrit Ghee by Desi Gold Naturals.
                  </p>
                  <p className="text-[15px] leading-[1.65] text-[#5C564F] max-w-[48ch]">
                    Carefully sourced and packed with attention to quality, hygiene and presentation, our ghee is made to bring traditional flavour to your everyday meals.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
                  <a
                    href="#products"
                    className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 text-sm font-medium text-[#FAF9F6] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6213] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                  >
                    Shop Mayapur Amrit Ghee
                  </a>
                  <a
                    href="#wholesale"
                    className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#1C1917] hover:text-[#8C6213] transition-colors whitespace-nowrap group"
                  >
                    <span>Wholesale Enquiries</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Right editorial hero photograph */}
              <div className="lg:col-span-6 bg-[#F3F0E8] aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden">
                <ResilientImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fallbackLabel={BUSINESS.productLine}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Full-width hairline summary strip below the hero split */}
            <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E5DFD3] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
              <div>
                <p className="text-xs text-[#5C564F]">Product</p>
                <p className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
                  Desi Cow Ghee
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C564F]">Pack Sizes</p>
                <p className="mt-1 font-display text-xl font-semibold text-[#1C1917] tabular-nums">
                  250 ml · 500 ml · 1 Litre
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C564F]">Customer Rating</p>
                <a
                  href="#reviews"
                  className="mt-1 inline-block font-display text-xl font-semibold text-[#1C1917] hover:text-[#8C6213] transition-colors tabular-nums"
                >
                  {RATING_SUMMARY.score.toFixed(1)} out of {RATING_SUMMARY.outOf}
                </a>
              </div>
              <div>
                <p className="text-xs text-[#5C564F]">Availability</p>
                <p className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
                  All West Bengal
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Our Products */}
        <section id="products" className="scroll-mt-16 border-b border-[#E5DFD3]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-wide text-[#8C6213]">
                  Our Products
                </p>
                <h2 className="font-display text-4xl sm:text-[42px] leading-[1.1] font-semibold text-[#1C1917]">
                  Mayapur Amrit Ghee
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-[#5C564F] max-w-[42ch]">
                Three convenient pack sizes sealed with care for everyday home cooking, gifting, and retail shelves across West Bengal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {PRODUCTS.map((product) => {
                const qtyInBag = getProductQty(product.id);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="block w-full aspect-[4/3] bg-[#F3F0E8] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                      aria-label={`View details for ${product.name} ${product.sizeLabel}`}
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackLabel={`${product.name} — ${product.sizeLabel}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </button>

                    <div className="flex flex-col flex-1 pt-5 gap-4">
                      <div className="space-y-1.5">
                        <p className="text-xs text-[#5C564F]">
                          {product.subtitle} <span aria-hidden="true">·</span> {product.idealFor}
                        </p>
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="text-left hover:text-[#8C6213] transition-colors cursor-pointer"
                            >
                              {product.sizeLabel} Jar
                            </button>
                          </h3>
                          <p className="text-lg font-medium text-[#1C1917] tabular-nums shrink-0">
                            {formatINR(product.price)}
                          </p>
                        </div>
                        <p className="text-sm leading-relaxed text-[#5C564F] pt-1">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-auto pt-4 border-t border-[#E5DFD3] flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleAddToBag(product.id, 1)}
                          className="flex-1 min-h-[42px] px-4 py-2 text-sm font-medium text-[#FAF9F6] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors rounded-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6213]"
                        >
                          {qtyInBag > 0 ? `Add Another (${qtyInBag})` : 'Add to Bag'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#1C1917] border border-[#E5DFD3] bg-white hover:bg-[#F3F0E8] transition-colors rounded-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F]"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Why Choose Mayapur Amrit Ghee */}
        <section id="quality" className="scroll-mt-16 bg-[#F3F0E8]/65">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              {/* Left editorial photograph */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 bg-[#E5DFD3] overflow-hidden min-h-[320px]">
                  <ResilientImage
                    src={EDITORIAL_IMAGE.src}
                    alt={EDITORIAL_IMAGE.alt}
                    fallbackLabel="Traditional golden ghee poured over warm steamed rice"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#5C564F]">
                  Traditional flavour crafted for everyday Bengali kitchens — from warm rice and dal to festive sweets.
                </p>
              </div>

              {/* Right numbered quality pillars */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wide text-[#8C6213]">
                    Quality &amp; Craft
                  </p>
                  <h2 className="font-display text-4xl sm:text-[42px] leading-[1.1] font-semibold text-[#1C1917]">
                    Why Choose Mayapur Amrit Ghee?
                  </h2>
                </div>

                <ol className="divide-y divide-[#DFD8C8] border-y border-[#DFD8C8]">
                  {QUALITY_PILLARS.map((pillar) => (
                    <li
                      key={pillar.number}
                      className="py-5 grid grid-cols-[44px_1fr] gap-4 items-baseline"
                    >
                      <span className="font-display text-xl font-semibold text-[#8C6213] tabular-nums">
                        {pillar.number}.
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-[17px] font-semibold text-[#1C1917]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#5C564F]">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="text-xs text-[#5C564F]">
                  Note: Laboratory testing details are provided subject to the available batch report upon enquiry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Customer Reviews */}
        <ReviewsSection />

        {/* Section 5: Retail & Wholesale Enquiries */}
        <EnquirySection
          items={bagItems}
          orderType={orderType}
          onChangeOrderType={setOrderType}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </main>

      {/* Quiet footer */}
      <footer className="bg-[#FAF9F6] border-t border-[#E5DFD3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="font-display text-2xl font-semibold text-[#1C1917]">
                {BUSINESS.brand}
              </p>
              <p className="text-sm text-[#5C564F]">
                {BUSINESS.closingLine}
              </p>
              <address className="not-italic text-xs text-[#5C564F] pt-1">
                Office: {BUSINESS.officeAddress}
              </address>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-[#5C564F]">
              <a href="#products" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
                Products
              </a>
              <a href="#quality" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
                Quality
              </a>
              <a href="#reviews" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
                Reviews
              </a>
              <a href="#wholesale" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
                Wholesale
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="font-medium text-[#1C1917] hover:text-[#8C6213] transition-colors tabular-nums whitespace-nowrap"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5C564F]">
            <p>
              © {new Date().getFullYear()} {BUSINESS.brand}. All rights reserved.
            </p>
            <p>Retail &amp; Wholesale Supply across {BUSINESS.region}</p>
          </div>
        </div>
      </footer>

      {/* Interactive Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={setSelectedProduct}
        onAddToBag={handleAddToBag}
      />

      {/* Interactive Order Bag Slide-over Drawer */}
      <OrderBagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        orderType={orderType}
        onChangeOrderType={setOrderType}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddItem={(productId) => handleAddToBag(productId, 1)}
        onProceedToForm={handleProceedToForm}
      />

      {/* Subtle transient add-to-bag notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-4 bg-[#1C1917] text-[#FAF9F6] px-4 py-3 text-sm shadow-lg border border-[#FAF9F6]/10"
        >
          <span className="inline-flex items-center gap-2">
            <Check className="w-4 h-4 text-[#D1A74A] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="text-xs font-medium text-[#D1A74A] hover:underline whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
