import React, { useState } from 'react';
import { Calendar, Check, FileSearch, Sparkles } from 'lucide-react';
import { THEMED_EVENTS } from '../data/table33Data';
import { EventSeatState } from '../types';
import { SafeImage } from './SafeImage';

interface EventsSectionProps {
  events: EventSeatState[];
  onBookEvent: (eventId: string) => void;
  onJumpToPreOrder: () => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  onBookEvent,
  onJumpToPreOrder,
}) => {
  const [activeEventId, setActiveEventId] = useState<string>(THEMED_EVENTS[0].id);
  const [revealedClueIdx, setRevealedClueIdx] = useState<number>(0);

  const activeTheme = THEMED_EVENTS.find((e) => e.id === activeEventId) || THEMED_EVENTS[0];
  const liveSeatInfo = events.find((e) => e.id === activeTheme.bookableEventId);
  const seatsLeft = liveSeatInfo ? Math.max(0, liveSeatInfo.totalSeats - liveSeatInfo.bookedSeats) : 4;
  const isMurderMystery = activeTheme.id === 'murder-mystery';

  return (
    <section
      id="events"
      className="py-16 sm:py-24 bg-[#A7C7E2]/25 border-b border-[#624837]/15"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#532136] mb-2">
              SIGNATURE THEMED GATHERINGS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#24160E] max-w-xl">
              Diwali Phool-House &amp; Murder Mystery Gatherings
            </h2>
            <p className="text-base text-[#624837] mt-2 max-w-[60ch]">
              Beyond our monthly menus, Table 33 hosts immersive afternoons and candlelit nights
              built around storytelling, florals, and keepsake menus.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1.5 bg-[#FFFDF4] border border-[#624837]/15 rounded-xl shrink-0">
            {THEMED_EVENTS.map((ev) => {
              const selected = ev.id === activeTheme.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveEventId(ev.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? ev.id === 'murder-mystery'
                        ? 'bg-[#532136] text-[#FDF5CC]'
                        : 'bg-[#D24A24] text-[#FFFDF4]'
                      : 'text-[#624837] hover:text-[#24160E]'
                  }`}
                >
                  {ev.id === 'murder-mystery' ? 'Murder Mystery Lunch' : 'Diwali Phool-House'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#FFFDF4] border border-[#624837]/15 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            {activeTheme.galleryPhotos.map((photo) => (
              <div
                key={photo.src}
                className="group relative rounded-xl overflow-hidden border border-[#624837]/15 bg-[#24160E] aspect-[4/5]"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.label}
                  fallbackTitle={photo.label}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24160E]/90 via-[#24160E]/35 to-transparent p-3 text-[#FFFDF4]">
                  <p className="text-xs font-medium leading-snug">{photo.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#624837] mb-2">
                <span
                  className={`font-semibold ${
                    isMurderMystery ? 'text-[#532136]' : 'text-[#D24A24]'
                  }`}
                >
                  {activeTheme.editionLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTheme.dateInfo}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#24160E]">
                {activeTheme.title}
              </h3>

              <p className="text-sm sm:text-base text-[#24160E]/85 leading-relaxed mt-3">
                {activeTheme.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeTheme.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#624837]">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isMurderMystery ? 'text-[#532136]' : 'text-[#D24A24]'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {activeTheme.dossiers && (
                <div className="mt-6 pt-5 border-t border-[#624837]/15">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24160E]">
                      <FileSearch className="w-4 h-4 text-[#532136]" />
                      <span>Inspect Confidential Suspect Dossiers</span>
                    </span>
                    <span className="font-mono-tabular text-xs text-[#624837]">
                      Tap a role to peek
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {activeTheme.dossiers.map((dos, idx) => (
                      <button
                        key={dos.role}
                        type="button"
                        onClick={() => setRevealedClueIdx(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          revealedClueIdx === idx
                            ? 'bg-[#532136] text-[#FDF5CC] border-[#532136]'
                            : 'bg-[#FDF5CC] text-[#24160E] border-[#624837]/20 hover:border-[#532136]'
                        }`}
                      >
                        {dos.role}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#532136] border border-[#532136] rounded-xl p-4 text-sm text-[#FDF5CC]">
                    <p className="font-mono-tabular text-xs text-[#F7E391] mb-1">
                      {activeTheme.dossiers[revealedClueIdx].menuCourse}
                    </p>
                    <p className="italic">
                      &ldquo;{activeTheme.dossiers[revealedClueIdx].clue}&rdquo;
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#624837]/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs text-[#624837]">UPCOMING ENCORE</p>
                <p className="text-sm font-semibold text-[#24160E]">
                  {seatsLeft} of {liveSeatInfo?.totalSeats || 12} seats available · ₹
                  {(liveSeatInfo?.pricePerSeat || 2100).toLocaleString('en-IN')}/guest
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {activeTheme.id === 'diwali-phool-house' && (
                  <button
                    type="button"
                    onClick={onJumpToPreOrder}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#24160E] bg-[#F7E391] hover:bg-[#efd77c] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Pre-Order Festive Hampers</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onBookEvent(activeTheme.bookableEventId)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFDF4] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isMurderMystery
                      ? 'bg-[#532136] hover:bg-[#3f1829]'
                      : 'bg-[#D24A24] hover:bg-[#B83C19]'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Encore Seat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
