import React, { useState } from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS, SOCIAL_LINKS } from '../data/table33Data';
import { SafeImage } from './SafeImage';

const WHATSAPP_TOPICS = [
  {
    label: 'Private Supper Inquiry',
    text: 'Hi Table 33! I would love to inquire about booking a private supper for our group in Prayagraj.',
  },
  {
    label: 'Custom Celebration Cake',
    text: 'Hi Chef Utkarsh! I want to pre-order a custom celebration cake from Table 33 Bakehouse.',
  },
  {
    label: 'Dietary / Jain Menu Question',
    text: 'Hello Table 33! Could you help with Jain / 100% eggless customisations for an upcoming seating?',
  },
  {
    label: 'Arrival & Directions Help',
    text: 'Hi Table 33! We have a confirmed seat and need quick directions to Civil Lines studio.',
  },
];

export const Footer: React.FC = () => {
  const [waMessage, setWaMessage] = useState(WHATSAPP_TOPICS[0].text);

  return (
    <footer className="bg-[#F7E391]/75 border-t border-[#624837]/15 pt-16 pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#FFFDF4] border border-[#624837]/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#624837]/12">
              <div className="flex items-center gap-3.5">
                <SafeImage
                  src={BRAND_ASSETS.chefPlating}
                  alt="Chef Utkarsh plating at Table 33"
                  fallbackTitle="Chef Utkarsh"
                  className="w-12 h-12 rounded-full object-cover border border-[#624837]/20"
                />
                <div>
                  <p className="font-mono-tabular text-xs text-[#D24A24] font-semibold">
                    INSTAGRAM EXTENSIONS
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#24160E]">
                    Follow the Kitchen &amp; Table Drops
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={SOCIAL_LINKS.instagramClub}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#532136] hover:bg-[#3f1828] text-[#FDF5CC] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@at.table33</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={SOCIAL_LINKS.instagramChef}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#A7C7E2]/65 hover:bg-[#A7C7E2] text-[#1D4294] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@foodbyutkarsh</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 mt-5">
              {[
                {
                  src: '/assets/aistudio/menu1_podicornribs_d09242da.webp',
                  alt: 'Podi Corn Ribs post on @at.table33',
                  title: 'Podi Corn Ribs',
                },
                {
                  src: '/assets/aistudio/diwaliaesthetic_af121483.jpg',
                  alt: 'Diwali matchbox and marigold post',
                  title: 'Diwali Phool-House',
                },
                {
                  src: '/assets/aistudio/themedlunch_2924722a.jpg',
                  alt: 'Murder Mystery Lunch post',
                  title: 'Murder Mystery Lunch',
                },
                {
                  src: '/assets/aistudio/menu3_rigatoni_819b8d67.jpg',
                  alt: 'Sundried tomato rigatoni post',
                  title: 'Menu 03 Rigatoni',
                },
              ].map((tile) => (
                <a
                  key={tile.src}
                  href={SOCIAL_LINKS.instagramClub}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-square rounded-xl overflow-hidden border border-[#624C3C]/15 hover:opacity-90 transition-opacity"
                >
                  <SafeImage
                    src={tile.src}
                    alt={tile.alt}
                    fallbackTitle={tile.title}
                    className="w-full h-full object-cover"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFDF4] border border-[#624C3C]/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular font-semibold text-[#C8431F] mb-1">
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP EXTENSION · WALINK.ME/FHO8K8</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#261911]">
                Direct WhatsApp Concierge
              </h3>
              <p className="text-xs text-[#624C3C] mt-1">
                Pick a quick topic or edit your message to start a direct chat with Table 33.
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {WHATSAPP_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => setWaMessage(topic.text)}
                    className={`px-2.5 py-1 text-xs rounded-lg border cursor-pointer transition-colors ${
                      waMessage === topic.text
                        ? 'bg-[#261911] text-[#FDF7DC] border-[#261911]'
                        : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/20'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <textarea
                rows={2}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                aria-label="WhatsApp message draft"
                className="w-full mt-3 px-3 py-2 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-xs text-[#261911]"
              />
            </div>

            <a
              href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 w-full py-3 px-4 rounded-xl bg-[#C8431F] hover:bg-[#AD3717] text-[#FFFDF4] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp (walink.me/fho8k8)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-[#624837]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#624837]">
          <div className="flex items-center gap-3">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Table 33 logo"
              fallbackTitle="33"
              className="w-9 h-9 rounded-lg object-cover border border-[#D24A24]/30"
            />
            <span className="font-semibold text-[#24160E]">Table 33 Supper Club</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#D24A24]" />
              Civil Lines, Prayagraj
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#menus" className="hover:text-[#261911]">
              Menus
            </a>
            <a href="#events" className="hover:text-[#261911]">
              Events
            </a>
            <a href="#reserve" className="hover:text-[#261911]">
              Reservations &amp; Arrival Tracker
            </a>
            <a href="#pre-order" className="hover:text-[#261911]">
              Pre-Order Bakehouse
            </a>
            <a href="#reviews" className="hover:text-[#261911]">
              Reviews
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
