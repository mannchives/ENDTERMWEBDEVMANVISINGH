import React, { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BAKEHOUSE_ITEMS, BRAND_ASSETS, SOCIAL_LINKS } from '../data/table33Data';
import { BakehouseItem, PreOrderCartItem, PreOrderRecord } from '../types';
import { SafeImage } from './SafeImage';

interface PreOrderSectionProps {
  onAttachPreOrderNote: (summary: string) => void;
}

const CATEGORIES: Array<'All' | BakehouseItem['category']> = [
  'All',
  'Cookies',
  'Celebration Cakes',
  'Festive Hampers',
];

export const PreOrderSection: React.FC<PreOrderSectionProps> = ({ onAttachPreOrderNote }) => {
  const [category, setCategory] = useState<'All' | BakehouseItem['category']>('All');
  const [customizingItem, setCustomizingItem] = useState<BakehouseItem | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>('100% Eggless');
  const [inscription, setInscription] = useState<string>('');
  const [cart, setCart] = useState<PreOrderCartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupDate, setPickupDate] = useState('This Saturday');
  const [arrivalTimeSlot, setArrivalTimeSlot] = useState('4:00 PM – 5:00 PM');
  const [dietaryMode, setDietaryMode] = useState('100% Eggless');
  const [giftNote, setGiftNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<PreOrderRecord | null>(null);
  const [altPhotoIds, setAltPhotoIds] = useState<Record<string, boolean>>({});

  const toggleAltPhoto = (itemId: string) => {
    setAltPhotoIds((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const visibleItems =
    category === 'All' ? BAKEHOUSE_ITEMS : BAKEHOUSE_ITEMS.filter((i) => i.category === category);

  const openCustomizer = (item: BakehouseItem) => {
    setCustomizingItem(item);
    setSelectedVariant(item.dietaryOptions[0] || '100% Eggless');
    setInscription('');
  };

  const addToBag = (item: BakehouseItem, variant: string, customInscription: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (c) =>
          c.item.id === item.id &&
          c.variant === variant &&
          c.customInscription === customInscription
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = { ...next[existingIdx], quantity: next[existingIdx].quantity + 1 };
        return next;
      }
      return [...prev, { item, quantity: 1, variant, customInscription }];
    });
    setCustomizingItem(null);
    setBagOpen(true);
  };

  const updateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry, idx) =>
          idx === index ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);
  const totalAmount = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    try {
      const resp = await fetch('/api/preorders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          email,
          phone,
          pickupDate,
          arrivalTimeSlot,
          dietaryMode,
          giftNote,
          items: cart.map((c) => ({
            id: c.item.id,
            name: c.item.name,
            quantity: c.quantity,
            unitPrice: c.item.price,
            variant: c.variant,
            customInscription: c.customInscription,
          })),
        }),
      });
      const data = await resp.json();
      if (resp.ok) {
        setConfirmedOrder(data.preOrder);
        setCart([]);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppPreOrderSummary = () => {
    const lines = cart.map(
      (c) =>
        `• ${c.quantity}x ${c.item.name} (${c.variant}${
          c.customInscription ? `, Note: "${c.customInscription}"` : ''
        }) — ₹${c.item.price * c.quantity}`
    );
    return `Hi Table 33! I'd like to pre-order:\n${lines.join('\n')}\nTotal: ₹${totalAmount}\nPickup: ${pickupDate} (${arrivalTimeSlot})`;
  };

  return (
    <section id="pre-order" className="py-16 sm:py-24 bg-[#D7E8BF]/30 border-b border-[#624837]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFDF4] border border-[#624837]/15 rounded-2xl p-6 sm:p-8 mb-10">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#1D4294] mb-2">
              SMALL-BATCH BAKEHOUSE PRE-ORDERS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#24160E]">
              Take Table 33 Home — Cookies, Celebration Cakes &amp; Hampers
            </h2>
            <p className="text-base text-[#624837] mt-3 max-w-[60ch]">
              Baked to order in Civil Lines with brown butter, couverture chocolate, jowar millet,
              and seasonal fruit. Choose 100% eggless, sugar-free, or custom cake inscriptions and
              schedule your exact pickup window.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4294] hover:bg-[#153375] text-[#FFFDF4] text-sm font-semibold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pre-Order Bag ({totalItems})</span>
              </button>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F7E391] hover:bg-[#edd77d] text-[#24160E] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Custom Cake on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#624837]/15 bg-[#F7E391]">
            <SafeImage
              src={BRAND_ASSETS.orderHero}
              alt="Table 33 freshly baked chocolate chunk cookies"
              fallbackTitle="Small-Batch Bakehouse"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFDF4] border border-[#624837]/15 rounded-xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#D24A24] text-[#FFFDF4]'
                    : 'text-[#624837] hover:text-[#24160E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={() => {
                onAttachPreOrderNote(
                  cart.map((c) => `${c.quantity}x ${c.item.name} (${c.variant})`).join(', ')
                );
                document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs sm:text-sm font-semibold text-[#D24A24] hover:underline cursor-pointer"
            >
              Attach Bag ({totalItems} items) to Supper Reservation →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => {
            const showingAlt = Boolean(item.secondaryImage && altPhotoIds[item.id]);
            const displayedPhoto = showingAlt && item.secondaryImage ? item.secondaryImage : item.image;
            return (
              <article
                key={item.id}
                className="bg-[#FFFDF4] border border-[#624837]/15 rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div>
                  <div className="relative aspect-[4/4] w-full bg-[#F7E391]/40 overflow-hidden">
                    <SafeImage
                      src={displayedPhoto}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover"
                    />
                    {item.secondaryImage && (
                      <button
                        type="button"
                        onClick={() => toggleAltPhoto(item.id)}
                        className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#FFFDF4]/92 hover:bg-[#F7E391] text-[#24160E] text-[11px] font-semibold border border-[#624837]/20 cursor-pointer transition-colors"
                      >
                        {showingAlt ? 'View Main Photo' : 'See Another Angle'}
                      </button>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-mono-tabular text-[#1D4294] font-semibold uppercase tracking-wide">
                      {item.category} · {item.leadTime}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#24160E] mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#624837] leading-relaxed mt-2">{item.description}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#624837]/12 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-tabular text-base font-semibold text-[#24160E]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[11px] text-[#624837]">{item.unitLabel}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCustomizer(item)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D24A24] hover:bg-[#B83C19] text-[#FFFDF4] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Customise &amp; Add</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {customizingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Customise ${customizingItem.name}`}
          className="fixed inset-0 z-50 bg-[#1B120C]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCustomizingItem(null)}
        >
          <div
            className="bg-[#FFFDF4] border border-[#624C3C]/20 rounded-2xl max-w-md w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs text-[#C8431F]">
                  {customizingItem.category}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#261911]">
                  {customizingItem.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close customizer"
                onClick={() => setCustomizingItem(null)}
                className="p-1.5 rounded-lg text-[#624C3C] hover:bg-[#F6E394]/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#261911] mb-2">
                Select Dietary / Recipe Variant
              </p>
              <div className="flex flex-wrap gap-2">
                {customizingItem.dietaryOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedVariant(opt)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer transition-colors ${
                      selectedVariant === opt
                        ? 'bg-[#261911] text-[#FDF7DC] border-[#261911]'
                        : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/20'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="item-inscription"
                className="block text-xs font-semibold text-[#261911] mb-1.5"
              >
                {customizingItem.customizableInscription
                  ? 'Cake Inscription / Gift Card Message'
                  : 'Allergy or Packaging Note (Optional)'}
              </label>
              <input
                id="item-inscription"
                type="text"
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder={
                  customizingItem.customizableInscription
                    ? 'e.g. Happy Birthday Ananya!'
                    : 'e.g. Extra gift ribbon / no walnuts'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm text-[#261911]"
              />
            </div>

            <button
              type="button"
              onClick={() => addToBag(customizingItem, selectedVariant, inscription)}
              className="w-full py-3 rounded-xl bg-[#C8431F] hover:bg-[#AD3717] text-[#FFFDF4] text-sm font-semibold transition-colors cursor-pointer"
            >
              Add to Pre-Order Bag · ₹{customizingItem.price.toLocaleString('en-IN')}
            </button>
          </div>
        </div>
      )}

      {bagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Table 33 Pre-Order Bag"
          className="fixed inset-0 z-50 bg-[#1B120C]/65 flex justify-end"
          onClick={() => setBagOpen(false)}
        >
          <div
            className="bg-[#FFFDF4] w-full max-w-md h-full overflow-y-auto p-6 flex flex-col justify-between border-l border-[#624C3C]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#624C3C]/15">
                <h3 className="font-display text-2xl font-semibold text-[#261911]">
                  Pre-Order Bag
                </h3>
                <button
                  type="button"
                  aria-label="Close bag"
                  onClick={() => setBagOpen(false)}
                  className="p-2 rounded-lg text-[#624C3C] hover:bg-[#F6E394]/60 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {confirmedOrder ? (
                <div className="mt-6 p-5 rounded-2xl bg-[#FDF7DC] border border-[#C8431F]/35 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E6B43]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Baking Scheduled!</span>
                  </div>
                  <p className="font-display text-xl font-semibold text-[#261911]">
                    Order {confirmedOrder.orderCode}
                  </p>
                  <p className="text-sm text-[#624C3C]">
                    Pickup: {confirmedOrder.pickupDate} · {confirmedOrder.arrivalTimeSlot}
                  </p>
                  <p className="text-sm font-mono-tabular font-semibold text-[#261911]">
                    Total: ₹{confirmedOrder.totalAmount.toLocaleString('en-IN')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmedOrder(null)}
                    className="text-xs font-semibold text-[#C8431F] underline cursor-pointer"
                  >
                    Start Another Pre-Order
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <p className="mt-8 text-sm text-[#624C3C]">
                  Your pre-order bag is empty. Pick a cookie tin, millet pack, or celebration cake
                  to schedule baking.
                </p>
              ) : (
                <>
                  <div className="mt-4 space-y-3">
                    {cart.map((entry, idx) => (
                      <div
                        key={`${entry.item.id}-${entry.variant}-${idx}`}
                        className="p-3.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/15 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#261911]">{entry.item.name}</p>
                          <p className="text-xs text-[#624C3C]">{entry.variant}</p>
                          {entry.customInscription && (
                            <p className="text-xs text-[#C8431F] mt-0.5">
                              Note: &ldquo;{entry.customInscription}&rdquo;
                            </p>
                          )}
                          <p className="font-mono-tabular text-xs font-semibold text-[#261911] mt-1">
                            ₹{(entry.item.price * entry.quantity).toLocaleString('en-IN')}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQty(idx, -1)}
                            className="w-7 h-7 rounded-lg bg-[#FFFDF4] border border-[#624C3C]/20 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono-tabular text-sm font-semibold w-5 text-center">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQty(idx, 1)}
                            className="w-7 h-7 rounded-lg bg-[#FFFDF4] border border-[#624C3C]/20 flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleCheckout} className="mt-6 space-y-3 border-t border-[#624C3C]/15 pt-5">
                    <div className="flex items-center justify-between text-sm font-semibold text-[#261911] mb-2">
                      <span>Subtotal</span>
                      <span className="font-mono-tabular text-base">
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email (for confirmation)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="px-3 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-xs"
                      >
                        <option value="This Friday">This Friday</option>
                        <option value="This Saturday">This Saturday</option>
                        <option value="This Sunday">This Sunday</option>
                        <option value="Next Supper Night">Next Supper Night</option>
                      </select>

                      <select
                        value={arrivalTimeSlot}
                        onChange={(e) => setArrivalTimeSlot(e.target.value)}
                        className="px-3 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-xs"
                      >
                        <option value="12:00 PM – 1:00 PM">12:00 PM – 1:00 PM</option>
                        <option value="4:00 PM – 5:00 PM">4:00 PM – 5:00 PM</option>
                        <option value="7:00 PM – 8:00 PM">7:00 PM – 8:00 PM</option>
                      </select>
                    </div>

                    <select
                      value={dietaryMode}
                      onChange={(e) => setDietaryMode(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-xs"
                    >
                      <option value="100% Eggless">Kitchen Preference: 100% Eggless</option>
                      <option value="Classic Butter & Eggs">Classic Butter &amp; Eggs</option>
                      <option value="No Added Sugar (Monk Fruit)">No Added Sugar (Monk Fruit)</option>
                      <option value="Nut-Free Packaging">Nut-Free Packaging</option>
                    </select>

                    <input
                      type="text"
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Gift note or delivery instructions"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm"
                    />

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-xl bg-[#C8431F] hover:bg-[#AD3717] text-[#FFFDF4] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {submitting ? 'Scheduling Bake...' : 'Confirm Bakehouse Pre-Order'}
                    </button>

                    <a
                      href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(
                        buildWhatsAppPreOrderSummary()
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 rounded-xl bg-[#F6E394] hover:bg-[#ebd479] text-[#261911] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Or Send This Bag Directly on WhatsApp</span>
                    </a>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
