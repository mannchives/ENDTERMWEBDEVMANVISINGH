import React from 'react';
import { ArrowRight, Calendar, Instagram, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS, SOCIAL_LINKS } from '../data/table33Data';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onReserveSeat: () => void;
  onExploreMenus: () => void;
  nextEventSeatsLeft: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onReserveSeat,
  onExploreMenus,
  nextEventSeatsLeft,
}) => {
  return (
    <section id="top" className="pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#624837]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#F7E391]/75 border border-[#624837]/15 rounded-2xl p-7 sm:p-10">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <SafeImage
                  src={BRAND_ASSETS.logo}
                  alt="Table 33 crest"
                  fallbackTitle="33"
                  className="w-12 h-12 rounded-xl object-cover border border-[#D24A24]/30 shadow-xs shrink-0"
                />
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] uppercase text-[#D24A24]">
                  Prayagraj Supper Club · Civil Lines · By Chef Utkarsh
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold leading-[1.04] tracking-tight text-[#24160E] mb-5 max-w-2xl">
                Golden hour pours,{' '}
                <em className="italic font-medium text-[#D24A24]">unhurried courses,</em> and a
                table lit for fourteen.
              </h1>

              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-base sm:text-lg text-[#624837] leading-relaxed max-w-[58ch] mb-7">
                Tucked inside Civil Lines, Prayagraj, Table 33 is an intimate supper club and
                small-batch bakehouse where candlelight, seasonal flavours, and quiet magic unfold
                around one shared table—from monsoon tastings and marigold-draped Diwali evenings to
                velvet-cloaked mystery lunches.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-7">
                <button
                  type="button"
                  onClick={onReserveSeat}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FFFDF4] bg-[#D24A24] hover:bg-[#B83C19] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Your Seat</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onExploreMenus}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#1D4294] bg-[#A7C7E2]/55 hover:bg-[#A7C7E2]/80 border border-[#1D4294]/25 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Past Menus</span>
                </button>
              </div>

              <div className="flex items-center gap-3.5 bg-[#FFFDF4]/85 border border-[#624837]/15 rounded-xl p-3.5 mb-6 max-w-md">
                <SafeImage
                  src={BRAND_ASSETS.chefPlating}
                  alt="Chef Utkarsh plating a fresh course in the Table 33 kitchen"
                  fallbackTitle="Chef Utkarsh"
                  className="w-14 h-14 rounded-lg object-cover shrink-0 border border-[#624837]/15"
                />
                <div className="text-xs">
                  <p className="font-mono-tabular font-semibold text-[#532136]">
                    FROM CHEF UTKARSH&rsquo;S KITCHEN
                  </p>
                  <p className="text-[#624837] leading-snug mt-0.5">
                    Every plate is finished fresh in Civil Lines—tailored to your allergies, Jain or
                    eggless preferences.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#624837]/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#624837]">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={SOCIAL_LINKS.instagramClub}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#24160E] hover:text-[#D24A24] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@at.table33</span>
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SOCIAL_LINKS.instagramChef}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#24160E] hover:text-[#D24A24] transition-colors"
                >
                  @foodbyutkarsh
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#24160E] hover:text-[#D24A24] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>

              <span className="font-mono-tabular text-xs font-semibold text-[#532136]">
                {nextEventSeatsLeft} seats open for Dec 19
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#624837]/15 bg-[#F7E391] min-h-[400px] lg:min-h-full">
            <SafeImage
              src={BRAND_ASSETS.heroOpening}
              alt="Chef Utkarsh serving Mango Basque cheesecake at Table 33 Prayagraj"
              fallbackTitle="Chef Utkarsh · An Afternoon at Table 33"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute top-4 right-4 w-14 h-14 rounded-xl overflow-hidden border-2 border-[#FFFDF4] shadow-md">
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="Table 33 seal"
                fallbackTitle="33"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24160E]/90 via-[#24160E]/40 to-transparent p-6 text-[#FFFDF4]">
              <p className="text-xs font-mono-tabular tracking-wider text-[#F7E391] mb-1">
                CHEF UTKARSH · PRAYAGRAJ
              </p>
              <p className="font-display text-lg sm:text-xl leading-snug">
                Mango Basque cheesecake plated fresh for Menu 01 guests.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="#reserve"
            className="group bg-[#FFFDF4] border border-[#D24A24]/25 rounded-xl p-5 hover:bg-[#F7E391]/45 transition-colors"
          >
            <p className="font-mono-tabular text-xs font-semibold text-[#D24A24] mb-1.5">01 · BOOKING</p>
            <h2 className="font-display text-lg font-semibold text-[#24160E] group-hover:text-[#D24A24] transition-colors">
              Table Reservations
            </h2>
            <p className="text-sm text-[#624837] mt-1">
              Instant email confirmation, calendar sync &amp; live arrival tracker.
            </p>
          </a>

          <a
            href="#menus"
            className="group bg-[#A7C7E2]/35 border border-[#1D4294]/20 rounded-xl p-5 hover:bg-[#A7C7E2]/55 transition-colors"
          >
            <p className="font-mono-tabular text-xs font-semibold text-[#1D4294] mb-1.5">02 · ARCHIVE</p>
            <h2 className="font-display text-lg font-semibold text-[#24160E] group-hover:text-[#1D4294] transition-colors">
              Previous Menus
            </h2>
            <p className="text-sm text-[#624837] mt-1">
              Explore Menu 01, Menu 02 &amp; Menu 03 course cards and reels.
            </p>
          </a>

          <a
            href="#events"
            className="group bg-[#532136]/8 border border-[#532136]/20 rounded-xl p-5 hover:bg-[#532136]/14 transition-colors"
          >
            <p className="font-mono-tabular text-xs font-semibold text-[#532136] mb-1.5">03 · GATHERINGS</p>
            <h2 className="font-display text-lg font-semibold text-[#24160E] group-hover:text-[#532136] transition-colors">
              Themed Events
            </h2>
            <p className="text-sm text-[#624837] mt-1">
              Diwali Phool-House supper &amp; A Murder Mystery Lunch.
            </p>
          </a>

          <a
            href="#pre-order"
            className="group bg-[#D7E8BF]/50 border border-[#624837]/20 rounded-xl p-5 hover:bg-[#D7E8BF]/80 transition-colors"
          >
            <p className="font-mono-tabular text-xs font-semibold text-[#2D5A27] mb-1.5">04 · BAKEHOUSE</p>
            <h2 className="font-display text-lg font-semibold text-[#24160E] group-hover:text-[#D24A24] transition-colors">
              Pre-Order Treats
            </h2>
            <p className="text-sm text-[#624837] mt-1">
              Eggless cookie tins, brown butter cakes &amp; dietary customisations.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
};
