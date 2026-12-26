
import { Check, Copy, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  BUSINESS,
  CartEntry,
  PRODUCTS,
  buildWhatsAppUrl,
  formatBagSummary,
  formatINR,
} from '../data/catalog';

const DATABASE_PRODUCT_IDS: Record<string, number> = {
  'ghee-250ml': 1,
  'ghee-500g': 2,
  'ghee-1kg': 3,
};

const CUSTOMER_ORDER_API =
  'https://desi-gold-admin.rohanbiswas0202.workers.dev/api/customer-order';

interface EnquirySectionProps {
  items: CartEntry[];
  orderType: 'retail' | 'wholesale';
  onChangeOrderType: (type: 'retail' | 'wholesale') => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
}

interface SubmittedReceipt {
  reference: string;
  orderType: 'retail' | 'wholesale';
  name: string;
  phone: string;
  city: string;
  address?: string;
  pincode?: string;
  notes: string;
  itemsSnapshot: CartEntry[];
  total: number;
  summaryText: string;
}

export function EnquirySection({
  items,
  orderType,
  onChangeOrderType,
  onUpdateQuantity,
}: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const getQty = (productId: string) =>
    items.find((entry) => entry.productId === productId)?.quantity ?? 0;

  const currentTotal = items.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    return product ? sum + product.price * entry.quantity : sum;
  }, 0);

  const totalJars = items.reduce(
    (sum, entry) => sum + entry.quantity,
    0
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
const rawDigits = trimmedPhone.replace(/\D/g, '');

const digitsOnly =
  rawDigits.length === 12 && rawDigits.startsWith('91')
    ? rawDigits.slice(2)
    : rawDigits;
    const trimmedCity = city.trim();
    const snapshot = items.filter((entry) => entry.quantity > 0);

    if (!trimmedName || !/^[6-9]\d{9}$/.test(digitsOnly)) {
      setError('Please enter your name and a valid 10-digit Indian mobile number.');
      return;
    }

    if (snapshot.length === 0) {
      setError('Please select at least one product.');
      return;
    }

    setError('');

    // Wholesale enquiries continue using WhatsApp.
    if (orderType === 'wholesale') {
      const reference = `DGN-${Math.floor(100000 + Math.random() * 900000)}`;

      const summaryText = formatBagSummary(snapshot, orderType, {
        name: trimmedName,
        phone: digitsOnly,
        city: trimmedCity || 'West Bengal',
        notes: notes.trim() || undefined,
      });

      setReceipt({
        reference,
        orderType,
        name: trimmedName,
        phone: digitsOnly,
        city: trimmedCity || 'West Bengal',
        notes: notes.trim(),
        itemsSnapshot: snapshot,
        total: currentTotal,
        summaryText,
      });

      return;
    }

    // Retail orders require delivery details.
    const trimmedAddress = address.trim();
    const trimmedPincode = pincode.trim();

    if (trimmedAddress.length < 5 || trimmedAddress.length > 500) {
      setError('Please enter your complete delivery address.');
      return;
    }

    if (!trimmedCity) {
      setError('Please enter your city.');
      return;
    }

    if (!/^\d{6}$/.test(trimmedPincode)) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }

    const apiItems = snapshot.map((entry) => ({
      product_id: DATABASE_PRODUCT_IDS[entry.productId],
      quantity: entry.quantity,
    }));

    if (apiItems.some((item) => !item.product_id)) {
      setError('A selected product could not be identified. Please refresh the page.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(CUSTOMER_ORDER_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_name: trimmedName,
          phone: digitsOnly,
          address: trimmedAddress,
          city: trimmedCity,
          pincode: trimmedPincode,
          items: apiItems,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to place your order. Please try again.'
        );
      }

      setReceipt({
        reference: result.order_id,
        orderType: 'retail',
        name: trimmedName,
        phone: digitsOnly,
        city: trimmedCity,
        address: trimmedAddress,
        pincode: trimmedPincode,
        notes: notes.trim(),
        itemsSnapshot: snapshot,
        total: result.total_amount,
        summaryText: `Order ID: ${result.order_id}\nPayment: Cash on Delivery\nName: ${trimmedName}\nPhone: ${digitsOnly}\nAddress: ${trimmedAddress}\nCity: ${trimmedCity}\nPIN: ${trimmedPincode}\nTotal: ${formatINR(result.total_amount)}`,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="wholesale"
      className="bg-[#1E3A2F] text-[#FAF9F6] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

        {/* Left editorial column */}
        <div id="contact" className="lg:col-span-5 space-y-8 scroll-mt-24">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-wide text-[#D1A74A]">
              Retail &amp; Wholesale Enquiries
            </p>
            <h2 className="font-display text-4xl sm:text-[44px] leading-[1.1] font-semibold text-[#FAF9F6]">
              Looking for premium ghee for your home, retail shop or business?
            </h2>
            <p className="text-[15px] leading-relaxed text-[#E5E0D5]">
              We welcome individual orders, bulk purchases, retailer enquiries and wholesale orders throughout West Bengal.
            </p>
          </div>

          <div className="pt-6 border-t border-[#FAF9F6]/15 space-y-5">
            <div>
              <p className="text-xs text-[#C7C2B6] mb-1">Direct Contact</p>
              <a
                href={BUSINESS.phoneHref}
                className="font-display text-3xl font-semibold text-[#FAF9F6] hover:text-[#D1A74A] transition-colors tabular-nums tracking-tight"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href={BUSINESS.phoneHref}
                className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#FAF9F6] text-[#1C1917] hover:bg-[#F3F0E8] transition-colors rounded-sm whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  items.length > 0
                    ? formatBagSummary(items, orderType)
                    : 'Hello Desi Gold Naturals, I would like to enquire about Mayapur Amrit Ghee.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium border border-[#FAF9F6]/35 text-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[#FAF9F6]/15 space-y-2 text-sm text-[#D6D1C5]">
            <p className="font-medium text-[#FAF9F6]">Serving Throughout West Bengal</p>
            <p className="leading-relaxed">
              From single household jars to carton-level retail supplies, speak with our team directly for availability and current batch test reports.
            </p>
          </div>
        </div>

        {/* Right interactive enquiry card */}
        <div className="lg:col-span-7 bg-[#FAF9F6] text-[#1C1917] p-6 sm:p-10">
          {receipt ? (
            <div className="space-y-6">
              <div className="space-y-2 pb-5 border-b border-[#E5DFD3]">
                <p className="text-xs font-medium text-[#8C6213] tabular-nums">
                  {receipt.orderType === 'retail'
                    ? `Order ID: ${receipt.reference}`
                    : `Enquiry Reference: ${receipt.reference}`}
                </p>

                <h3 className="font-display text-3xl font-semibold text-[#1C1917]">
                  {receipt.orderType === 'retail'
                    ? 'Your Order Has Been Placed!'
                    : 'Your enquiry summary is ready'}
                </h3>

                <p className="text-sm leading-relaxed text-[#5C564F]">
                  {receipt.orderType === 'retail'
                    ? 'Your order has been successfully recorded. Payment will be collected by Cash on Delivery.'
                    : `To confirm stock, delivery across West Bengal, and final pricing, send this pre-filled summary on WhatsApp or call ${BUSINESS.phoneDisplay} directly.`}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-[#E5DFD3]">
                  <div>
                    <p className="text-xs text-[#5C564F]">
                      {receipt.orderType === 'retail' ? 'Order Type' : 'Enquiry Type'}
                    </p>
                    <p className="font-medium text-[#1C1917]">
                      {receipt.orderType === 'wholesale'
                        ? 'Wholesale / Bulk'
                        : 'Retail Order'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#5C564F]">Name</p>
                    <p className="font-medium text-[#1C1917]">{receipt.name}</p>
                  </div>

                  <div>
                    <p className="text-xs text-[#5C564F]">Phone</p>
                    <p className="font-medium text-[#1C1917] tabular-nums">
                      {receipt.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#5C564F]">City / District</p>
                    <p className="font-medium text-[#1C1917]">{receipt.city}</p>
                  </div>

                  {receipt.orderType === 'retail' && (
                    <>
                      <div className="sm:col-span-2">
                        <p className="text-xs text-[#5C564F]">Delivery Address</p>
                        <p className="font-medium text-[#1C1917]">
                          {receipt.address}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#5C564F]">PIN Code</p>
                        <p className="font-medium text-[#1C1917]">
                          {receipt.pincode}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#5C564F]">Payment Method</p>
                        <p className="font-medium text-[#1C1917]">
                          Cash on Delivery
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {receipt.itemsSnapshot.length > 0 && (
                  <div className="space-y-2 pb-4 border-b border-[#E5DFD3]">
                    <p className="text-xs text-[#5C564F]">Selected Jars</p>

                    {receipt.itemsSnapshot.map((entry) => {
                      const prod = PRODUCTS.find((p) => p.id === entry.productId);
                      if (!prod) return null;

                      return (
                        <div
                          key={entry.productId}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-[#1C1917]">
                            {prod.subtitle} × {entry.quantity}
                          </span>
                          <span className="font-medium text-[#1C1917] tabular-nums">
                            {formatINR(prod.price * entry.quantity)}
                          </span>
                        </div>
                      );
                    })}

                    <div className="flex items-center justify-between pt-2 font-medium text-[#1C1917]">
                      <span>
                        {receipt.orderType === 'wholesale'
                          ? 'Indicative retail value'
                          : 'Order Total'}
                      </span>
                      <span className="tabular-nums">
                        {formatINR(receipt.total)}
                      </span>
                    </div>
                  </div>
                )}

                {receipt.notes && (
                  <div>
                    <p className="text-xs text-[#5C564F]">Notes</p>
                    <p className="text-[#1C1917]">{receipt.notes}</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2">
                {receipt.orderType === 'wholesale' && (
                  <a
                    href={buildWhatsAppUrl(receipt.summaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-5 py-3 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#FAF9F6] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors rounded-sm whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Enquiry on WhatsApp</span>
                  </a>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(receipt.summaryText)}
                    className="min-h-[42px] px-4 py-2 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#1C1917] border border-[#E5DFD3] bg-white hover:bg-[#F3F0E8] transition-colors rounded-sm cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1E3A2F]" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setCopied(false);
                      setError('');
                    }}
                    className="min-h-[42px] px-4 py-2 inline-flex items-center justify-center text-sm font-medium text-[#5C564F] hover:text-[#1C1917] transition-colors cursor-pointer"
                  >
                    {receipt.orderType === 'retail'
                      ? 'Place Another Order'
                      : 'Edit Enquiry'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#E5DFD3]">
                <div>
                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#1C1917]">
                    Send an Enquiry
                  </h3>
                  <p className="text-xs text-[#5C564F] mt-0.5">
                    Select quantities below or share your requirements.
                  </p>
                </div>

                {/* Interactive segmented toggle */}
                <div className="inline-flex p-1 bg-[#F3F0E8] border border-[#E5DFD3] shrink-0 self-start">
                  <button
                    type="button"
                    onClick={() => onChangeOrderType('retail')}
                    className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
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
                    className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      orderType === 'wholesale'
                        ? 'bg-white text-[#1C1917] shadow-sm'
                        : 'text-[#5C564F] hover:text-[#1C1917]'
                    }`}
                  >
                    Wholesale / Bulk
                  </button>
                </div>
              </div>

              {/* Pack selector synced with Order Bag */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#5C564F]">
                    Pack Quantities (Optional)
                  </span>

                  {totalJars > 0 && (
                    <span className="text-xs font-medium text-[#1C1917] tabular-nums">
                      {totalJars} {totalJars === 1 ? 'jar' : 'jars'} · {formatINR(currentTotal)}
                    </span>
                  )}
                </div>

                <div className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
                  {PRODUCTS.map((product) => {
                    const qty = getQty(product.id);

                    return (
                      <div
                        key={product.id}
                        className="py-3 flex items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-sm font-medium text-[#1C1917]">
                            {product.sizeLabel}
                          </span>
                          <span className="text-sm text-[#5C564F] mx-2" aria-hidden="true">
                            –
                          </span>
                          <span className="text-sm text-[#5C564F] tabular-nums">
                            {formatINR(product.price)}
                          </span>
                        </div>

                        <div className="inline-flex items-center border border-[#E5DFD3] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            disabled={qty === 0}
                            aria-label={`Remove one ${product.sizeLabel} jar`}
                            className="w-9 h-9 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>

                          <span className="w-9 text-center text-sm font-medium text-[#1C1917] tabular-nums">
                            {qty}
                          </span>

                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`Add one ${product.sizeLabel} jar`}
                            className="w-9 h-9 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Customer fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    Full Name <span className="text-[#8C6213]">*</span>
                  </label>

                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Subhamoy Chatterjee"
                    className="w-full h-11 px-3.5 text-sm bg-white text-[#1C1917] border border-[#E5DFD3] focus:outline-none focus:border-[#1E3A2F] placeholder:text-[#8E877E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    Phone / WhatsApp Number <span className="text-[#8C6213]">*</span>
                  </label>

                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full h-11 px-3.5 text-sm bg-white text-[#1C1917] border border-[#E5DFD3] focus:outline-none focus:border-[#1E3A2F] placeholder:text-[#8E877E] tabular-nums"
                  />
                </div>
              </div>

              {orderType === 'retail' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-address"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    Full Delivery Address <span className="text-[#8C6213]">*</span>
                  </label>

                  <textarea
                    id="enquiry-address"
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House number, street, area, landmark"
                    className="w-full p-3.5 text-sm bg-white text-[#1C1917] border border-[#E5DFD3] focus:outline-none focus:border-[#1E3A2F] placeholder:text-[#8E877E] resize-none"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-city"
                  className="block text-xs font-medium text-[#1C1917]"
                >
                  City / District in West Bengal {orderType === 'retail' && '*'}
                </label>

                <input
                  id="enquiry-city"
                  type="text"
                  required={orderType === 'retail'}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Kolkata, Nadia, Mayapur, Burdwan, Siliguri"
                  className="w-full h-11 px-3.5 text-sm bg-white text-[#1C1917] border border-[#E5DFD3] focus:outline-none focus:border-[#1E3A2F] placeholder:text-[#8E877E]"
                />
              </div>

              {orderType === 'retail' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-pincode"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    PIN Code <span className="text-[#8C6213]">*</span>
                  </label>

                  <input
                    id="enquiry-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={pincode}
                    onChange={(e) =>
                      setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="6-digit PIN code"
                    className="w-full h-11 px-3.5 text-sm bg-white text-[#1C1917] border border-[#E5DFD3] focus:outline-none focus:border-[#1E3A2F] placeholder:text-[#8E877E]"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-notes"
                  className="block text-xs font-medium text-[#1C1917]"
                >
                  {orderType === 'wholesale'
                    ? 'Shop / Business Name & Bulk Requirement'
                    : 'Delivery Notes or Questions'}
                </label>

                <textarea
                  id="enquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    orderType === 'wholesale'
                      ? 'Share your shop name, monthly volume estimate, or preferred pack mix...'
                      : 'Optional note about delivery timing or requesting the batch lab report...'
                  }
                  className="w-full p-3.5 text-sm bg-white text-[#1C1917] border border-[#E5DFD3] focus:outline-none focus:border-[#1E3A2F] placeholder:text-[#8E877E] resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#7F1D1D] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[46px] px-6 py-3 text-sm font-medium text-[#FAF9F6] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors rounded-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6213] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting
                  ? 'Placing Your Order...'
                  : orderType === 'wholesale'
                    ? 'Prepare Wholesale Enquiry'
                    : 'Place Order (Cash on Delivery)'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
