import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, MessageSquare, Palette, Sparkles, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/table33Data';
import { SafeImage } from './SafeImage';

type HatStyle = 'chef' | 'diwali' | 'detective' | 'baker';

interface ThemeShade {
  id: string;
  label: string;
  bodyFill: string;
  accentFill: string;
}

const THEME_SHADES: ThemeShade[] = [
  { id: 'buttercream', label: 'Buttercream', bodyFill: '#F7E391', accentFill: '#D24A24' },
  { id: 'skyblue', label: 'Sky Blue', bodyFill: '#A7C7E2', accentFill: '#1D4294' },
  { id: 'pistachio', label: 'Pistachio Mint', bodyFill: '#D7E8BF', accentFill: '#2D5A27' },
  { id: 'mulberry', label: 'Plum & Gold', bodyFill: '#FCD97D', accentFill: '#532136' },
];

const SECTION_TIPS: Record<string, { title: string; tip: string }> = {
  top: {
    title: 'Welcome to Table 33',
    tip: 'I am Buttercup, your Prayagraj table guide. Tap me anytime to jump to menus, reserve seats, or track your arrival!',
  },
  menus: {
    title: 'Past Menu Archive',
    tip: 'Switch between Menu 01, 02 & 03 tabs above, or watch the motion reels to see dishes plated live.',
  },
  events: {
    title: 'Themed Gatherings',
    tip: 'Click any suspect role in the Murder Mystery Lunch to peek at confidential clues before seats fill up!',
  },
  reserve: {
    title: 'Smart Reservations',
    tip: 'Book with custom dietary notes (Jain, Eggless, Vegan), sync to Google Calendar, and use Arrival Tracker when en route.',
  },
  'pre-order': {
    title: 'Small-Batch Bakehouse',
    tip: 'Need an eggless tin or custom birthday inscription? Tap Customise & Add, or attach your bag to a supper booking.',
  },
  reviews: {
    title: 'Picture Review Wall',
    tip: 'Tap "Story" on any Polaroid card to flip it open, react to dishes, or pin your own supper snapshot!',
  },
  gallery: {
    title: 'Supper Club Gallery',
    tip: 'Click any video reel or photo tile to open the full-screen lightbox viewer.',
  },
};

const QUICK_NAV = [
  { id: 'menus', label: 'Menus' },
  { id: 'events', label: 'Events' },
  { id: 'reserve', label: 'Reserve' },
  { id: 'pre-order', label: 'Pre-Order' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'gallery', label: 'Gallery' },
];

interface NavigationMascotProps {
  activeSection: string;
}

export const NavigationMascot: React.FC<NavigationMascotProps> = ({ activeSection }) => {
  const [panelOpen, setPanelOpen] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [tooltipsEnabled, setTooltipsEnabled] = useState(true);
  const [hatStyle, setHatStyle] = useState<HatStyle>(() => {
    try {
      return (localStorage.getItem('t33_mascot_hat') as HatStyle) || 'chef';
    } catch {
      return 'chef';
    }
  });
  const [shadeId, setShadeId] = useState<string>(() => {
    try {
      return localStorage.getItem('t33_mascot_shade') || 'buttercream';
    } catch {
      return 'buttercream';
    }
  });
  const [mascotName, setMascotName] = useState<string>(() => {
    try {
      return localStorage.getItem('t33_mascot_name') || 'Buttercup';
    } catch {
      return 'Buttercup';
    }
  });
  const [dismissedTipSection, setDismissedTipSection] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('t33_mascot_hat', hatStyle);
      localStorage.setItem('t33_mascot_shade', shadeId);
      localStorage.setItem('t33_mascot_name', mascotName);
    } catch {
      // Ignore storage errors
    }
  }, [hatStyle, shadeId, mascotName]);

  const currentShade = THEME_SHADES.find((s) => s.id === shadeId) || THEME_SHADES[0];
  const currentTip = SECTION_TIPS[activeSection] || SECTION_TIPS.top;
  const showAutoTooltip =
    tooltipsEnabled && !panelOpen && dismissedTipSection !== activeSection;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setPanelOpen(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]">
      {/* Context-Aware Helpful Tooltip Bubble */}
      <AnimatePresence>
        {showAutoTooltip && (
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-64 sm:w-72 bg-[#FFFDF4] border border-[#624C3C]/25 rounded-2xl p-3.5 shadow-lg text-left"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono-tabular text-[11px] font-semibold text-[#C8431F]">
                {mascotName} · {currentTip.title}
              </p>
              <button
                type="button"
                aria-label="Dismiss tip"
                onClick={() => setDismissedTipSection(activeSection)}
                className="text-[#624C3C] hover:text-[#261911] p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-[#261911] leading-relaxed mt-1">{currentTip.tip}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Compass & Mascot Customization Popover */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-80 bg-[#FFFDF4] border border-[#624C3C]/25 rounded-2xl p-4 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#624837]/15">
              <div className="flex items-center gap-2.5">
                <SafeImage
                  src={BRAND_ASSETS.logo}
                  alt="Table 33 badge"
                  fallbackTitle="33"
                  className="w-8 h-8 rounded-lg object-cover border border-[#D24A24]/30 shrink-0"
                />
                <div>
                  <p className="font-display text-base font-semibold text-[#24160E]">
                    {mascotName} · Table Guide
                  </p>
                  <p className="text-[11px] text-[#624837]">{currentTip.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowCustomize((prev) => !prev)}
                  aria-label="Customize mascot"
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                    showCustomize
                      ? 'bg-[#C8431F] text-[#FFFDF4]'
                      : 'bg-[#F6E394]/70 text-[#261911] hover:bg-[#F6E394]'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Style</span>
                </button>
                <button
                  type="button"
                  aria-label="Close guide"
                  onClick={() => setPanelOpen(false)}
                  className="p-1.5 rounded-lg text-[#624C3C] hover:bg-[#F6E394]/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!showCustomize ? (
              <>
                <div className="bg-[#FDF7DC] border border-[#624C3C]/15 rounded-xl p-3">
                  <p className="text-xs text-[#261911] leading-relaxed">{currentTip.tip}</p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#624C3C] mb-2">
                    <Compass className="w-3.5 h-3.5 text-[#C8431F]" />
                    <span>Quick Jump Navigation</span>
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {QUICK_NAV.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpTo(item.id)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          activeSection === item.id
                            ? 'bg-[#261911] text-[#FDF7DC] border-[#261911]'
                            : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/15 hover:border-[#C8431F]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#624C3C]/12 flex items-center justify-between text-xs">
                  <span className="text-[#624C3C] inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Auto Helpful Tooltips</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setTooltipsEnabled((prev) => !prev)}
                    className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                      tooltipsEnabled
                        ? 'bg-[#C8431F] text-[#FFFDF4]'
                        : 'bg-[#FDF7DC] text-[#624C3C] border border-[#624C3C]/20'
                    }`}
                  >
                    {tooltipsEnabled ? 'On' : 'Off'}
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="mascot-name-input"
                    className="block text-[11px] font-semibold text-[#261911] mb-1"
                  >
                    Mascot Name
                  </label>
                  <input
                    id="mascot-name-input"
                    type="text"
                    maxLength={18}
                    value={mascotName}
                    onChange={(e) => setMascotName(e.target.value || 'Buttercup')}
                    className="w-full px-3 py-1.5 rounded-lg bg-[#FDF7DC] border border-[#624C3C]/20 text-xs text-[#261911]"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold text-[#261911] mb-1.5">
                    Supper Theme Hat / Prop
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'chef', label: 'Chef Toque' },
                        { id: 'diwali', label: 'Diwali Marigold' },
                        { id: 'detective', label: 'Mystery Hat' },
                        { id: 'baker', label: 'Baker Beret' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHatStyle(opt.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                          hatStyle === opt.id
                            ? 'bg-[#261911] text-[#FDF7DC] border-[#261911]'
                            : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/20'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold text-[#261911] mb-1.5">
                    Pastel Yellow Theme Coat
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {THEME_SHADES.map((shade) => (
                      <button
                        key={shade.id}
                        type="button"
                        onClick={() => setShadeId(shade.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                          shadeId === shade.id
                            ? 'border-[#C8431F] bg-[#FDF7DC] font-semibold'
                            : 'border-[#624C3C]/20 bg-[#FFFDF4]'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-[#261911]/25"
                          style={{ backgroundColor: shade.bodyFill }}
                        />
                        <span>{shade.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCustomize(false)}
                  className="w-full py-2 rounded-xl bg-[#C8431F] text-[#FFFDF4] text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Done Styling {mascotName}</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated SVG Character Button */}
      <motion.button
        type="button"
        onClick={() => setPanelOpen((prev) => !prev)}
        aria-label={`Open ${mascotName} Table 33 navigation guide`}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="relative w-16 h-16 rounded-full bg-[#FFFDF4] border-2 border-[#261911] shadow-lg flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8431F]"
      >
        <svg viewBox="0 0 80 80" className="w-14 h-14 overflow-visible" aria-hidden="true">
          {/* Hat Variations */}
          {hatStyle === 'chef' && (
            <g>
              <path
                d="M25 26 C20 14, 34 8, 40 13 C46 8, 60 14, 55 26 Z"
                fill="#FFFDF4"
                stroke="#261911"
                strokeWidth="2.5"
              />
              <rect
                x="26"
                y="24"
                width="28"
                height="6"
                rx="2"
                fill={currentShade.accentFill}
                stroke="#261911"
                strokeWidth="2"
              />
            </g>
          )}
          {hatStyle === 'diwali' && (
            <g>
              <circle cx="28" cy="23" r="5" fill="#F59E0B" stroke="#261911" strokeWidth="1.8" />
              <circle cx="40" cy="20" r="6" fill="#FBBF24" stroke="#261911" strokeWidth="1.8" />
              <circle cx="52" cy="23" r="5" fill="#F59E0B" stroke="#261911" strokeWidth="1.8" />
              <circle cx="40" cy="20" r="2" fill="#C8431F" />
            </g>
          )}
          {hatStyle === 'detective' && (
            <g>
              <path
                d="M22 26 Q40 12 58 26 Z"
                fill="#624C3C"
                stroke="#261911"
                strokeWidth="2.2"
              />
              <path d="M18 26 H62" stroke="#261911" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          {hatStyle === 'baker' && (
            <g>
              <ellipse
                cx="42"
                cy="22"
                rx="16"
                ry="7"
                transform="rotate(-8 42 22)"
                fill={currentShade.accentFill}
                stroke="#261911"
                strokeWidth="2.2"
              />
              <line x1="42" y1="12" x2="43" y2="16" stroke="#261911" strokeWidth="2.2" />
            </g>
          )}

          {/* Brioche Bun Character Body */}
          <ellipse
            cx="40"
            cy="47"
            rx="22"
            ry="19"
            fill={currentShade.bodyFill}
            stroke="#261911"
            strokeWidth="2.5"
          />

          {/* Warm Apron with Table 33 overbar */}
          <path
            d="M25 53 Q40 58 55 53 L53 64 Q40 67 27 64 Z"
            fill={currentShade.accentFill}
            stroke="#24160E"
            strokeWidth="2"
          />
          <line x1="34" y1="54.2" x2="46" y2="53.4" stroke="#F7E391" strokeWidth="1.4" />
          <text
            x="40"
            y="62"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="#FFFDF4"
            fontFamily="monospace"
          >
            33
          </text>

          {/* Animated Blinking Eyes */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.15, 1] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            style={{ originY: '42px' }}
          >
            <circle cx="33" cy="42" r="2.6" fill="#261911" />
            <circle cx="47" cy="42" r="2.6" fill="#261911" />
          </motion.g>

          {/* Rosy Cheeks & Smile */}
          <circle cx="27" cy="46" r="2.4" fill="#E87A5D" opacity="0.65" />
          <circle cx="53" cy="46" r="2.4" fill="#E87A5D" opacity="0.65" />
          <path
            d="M36 46 Q40 50 44 46"
            fill="none"
            stroke="#261911"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Tasting Spoon / Magnifier Wave */}
          <motion.g
            animate={{ rotate: [-6, 10, -6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '60px', originY: '50px' }}
          >
            <line
              x1="59"
              y1="52"
              x2="68"
              y2="37"
              stroke="#261911"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {hatStyle === 'detective' ? (
              <circle
                cx="69"
                cy="34"
                r="4.5"
                fill="#FFFDF4"
                stroke="#261911"
                strokeWidth="2.2"
              />
            ) : (
              <ellipse
                cx="69"
                cy="35"
                rx="3.5"
                ry="4.5"
                fill="#F6E394"
                stroke="#261911"
                strokeWidth="2"
              />
            )}
          </motion.g>
        </svg>
      </motion.button>
    </div>
  );
};
