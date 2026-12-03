import React, { useState } from 'react';
import { Play, Sparkles, UtensilsCrossed } from 'lucide-react';
import { PAST_MENUS } from '../data/table33Data';
import { SafeImage } from './SafeImage';

interface MenusSectionProps {
  onRequestPrivateMenu: (menuTitle: string) => void;
}

export const MenusSection: React.FC<MenusSectionProps> = ({ onRequestPrivateMenu }) => {
  const [activeMenuId, setActiveMenuId] = useState<string>(PAST_MENUS[0].id);
  const [showReelModal, setShowReelModal] = useState(false);

  const activeMenu = PAST_MENUS.find((m) => m.id === activeMenuId) || PAST_MENUS[0];

  return (
    <section id="menus" className="py-16 sm:py-24 border-b border-[#624837]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className="font-mono-tabular text-xs font-semibold tracking-wider mb-2"
              style={{ color: activeMenu.highlightColor }}
            >
              PAST EDITIONS ARCHIVE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#24160E] max-w-xl">
              Previous Menus from the Table 33 Kitchen
            </h2>
            <p className="text-base text-[#624837] mt-2 max-w-[60ch]">
              Each edition is written around seasonal Prayagraj produce, playful textures, and
              shared curiosity—adaptable for vegetarian, Jain, and eggless tables.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Previous Menu Editions"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFDF4] border border-[#624837]/15 rounded-xl shrink-0"
          >
            {PAST_MENUS.map((menu) => {
              const isSelected = menu.id === activeMenu.id;
              return (
                <button
                  key={menu.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => {
                    setActiveMenuId(menu.id);
                    setShowReelModal(false);
                  }}
                  style={
                    isSelected
                      ? { backgroundColor: menu.surfaceColor, color: menu.inkColor }
                      : undefined
                  }
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected ? 'shadow-xs' : 'text-[#624837] hover:text-[#24160E]'
                  }`}
                >
                  {menu.edition} · {menu.dateLabel.split(',')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="border border-[#624837]/15 rounded-2xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-300"
          style={{ backgroundColor: activeMenu.surfaceColor, color: activeMenu.inkColor }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs mb-2 opacity-90">
              <span
                className="font-mono-tabular font-bold"
                style={{ color: activeMenu.highlightColor }}
              >
                {activeMenu.edition}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeMenu.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeMenu.courses.length} Courses</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold">
              {activeMenu.title}
            </h3>
            <p className="text-sm sm:text-base mt-2 max-w-[65ch] opacity-85">
              {activeMenu.seasonNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {activeMenu.reelVideo && (
              <button
                type="button"
                onClick={() => setShowReelModal((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#24160E] bg-[#FFFDF4]/90 hover:bg-[#FFFDF4] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{showReelModal ? 'Hide Edition Reel' : 'Watch Edition Reel'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onRequestPrivateMenu(activeMenu.title)}
              style={{ backgroundColor: activeMenu.highlightColor }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FFFDF4] hover:opacity-90 rounded-xl transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Request Private Supper</span>
            </button>
          </div>
        </div>

        {showReelModal && activeMenu.reelVideo && (
          <div className="mb-8 bg-[#24160E] rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row items-center gap-6 text-[#FDF5CC]">
            <video
              key={activeMenu.reelVideo}
              src={activeMenu.reelVideo}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full md:w-[360px] aspect-[3/4] max-h-[420px] rounded-xl object-cover bg-black"
            />
            <div className="space-y-3 max-w-lg">
              <p className="font-mono-tabular text-xs text-[#F7E391]">
                MOTION ARCHIVE · {activeMenu.edition}
              </p>
              <h4 className="font-display text-2xl font-semibold">{activeMenu.title}</h4>
              <p className="text-sm text-[#FDF5CC]/80 leading-relaxed">
                Every Table 33 menu is designed as a visual poster series and plated live in front
                of our guests in Civil Lines, Prayagraj.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeMenu.courses.map((course) => (
            <article
              key={`${activeMenu.id}-${course.index}`}
              className="bg-[#FFFDF4] border border-[#624837]/15 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div
                className="aspect-[4/5] w-full relative overflow-hidden"
                style={{ backgroundColor: `${activeMenu.surfaceColor}66` }}
              >
                {course.video ? (
                  <video
                    src={course.video}
                    poster={course.image}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : course.image ? (
                  <SafeImage
                    src={course.image}
                    alt={`${course.name} from ${activeMenu.edition}`}
                    fallbackTitle={course.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#624837]">
                    <UtensilsCrossed className="w-8 h-8 mb-2" />
                    <span className="font-display text-lg">{course.name}</span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#624837] mb-1.5">
                    <span
                      className="font-mono-tabular font-semibold"
                      style={{ color: activeMenu.highlightColor }}
                    >
                      {course.index}
                    </span>
                    <span>{course.courseType}</span>
                  </div>
                  <h4 className="font-display text-xl font-semibold text-[#24160E]">
                    {course.name}
                  </h4>
                  <p className="text-xs font-medium text-[#624837] mt-1">{course.subtitle}</p>
                  <p className="text-sm text-[#24160E]/85 leading-relaxed mt-3">
                    {course.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#624837]/12 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#624837]">
                  {course.dietaryTags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
