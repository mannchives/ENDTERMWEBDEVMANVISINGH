import React, { useState } from 'react';
import { Camera, Heart, RotateCw, Sparkles, Star, Utensils } from 'lucide-react';
import { ReviewRecord } from '../types';
import { SafeImage } from './SafeImage';

interface ReviewsSectionProps {
  reviews: ReviewRecord[];
  onReviewAdded: (review: ReviewRecord) => void;
  onReviewUpdated: (review: ReviewRecord) => void;
}

const PRESET_PHOTOS = [
  {
    label: 'Mango Basque',
    url: '/assets/aistudio/aestheticstuff7_6403e198.jpg',
  },
  {
    label: 'Bruleed Banana Cake',
    url: '/assets/aistudio/randomcake_22508c0f.jpg',
  },
  {
    label: 'Diwali Sweetness',
    url: '/assets/aistudio/diwaliaesthetic3_29dcbc47.jpg',
  },
  {
    label: 'Murder Mystery Dessert',
    url: '/assets/aistudio/themedlunch2_dc0fe5da.jpg',
  },
  {
    label: 'Table Setting',
    url: '/assets/aistudio/aestheticstuff4_72188d16.webp',
  },
];

const POLAROID_FRAMES = [
  { cardBg: '#FFFDF4', flipBg: '#F7E391', accent: '#D24A24', border: '#D24A24' },
  { cardBg: '#F4F9FD', flipBg: '#A7C7E2', accent: '#1D4294', border: '#1D4294' },
  { cardBg: '#F6FBF0', flipBg: '#D7E8BF', accent: '#2D5A27', border: '#2D5A27' },
  { cardBg: '#FFF6F4', flipBg: '#F7DFD7', accent: '#532136', border: '#532136' },
];

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  reviews,
  onReviewAdded,
  onReviewUpdated,
}) => {
  const [dishFilter, setDishFilter] = useState<string>('All');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [composerOpen, setComposerOpen] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [handle, setHandle] = useState('');
  const [eventTag, setEventTag] = useState('Menu 01 · Monsoon Debut');
  const [dishTag, setDishTag] = useState('Mango Basque Cheesecake');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [photoUrl, setPhotoUrl] = useState(PRESET_PHOTOS[0].url);
  const [submitting, setSubmitting] = useState(false);

  const eventOptions = ['All', ...Array.from(new Set(reviews.map((r) => r.eventTag)))];
  const filteredReviews =
    dishFilter === 'All' ? reviews : reviews.filter((r) => r.eventTag === dishFilter);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReact = async (id: string, type: 'yum' | 'heart' | 'sparkle') => {
    try {
      const resp = await fetch(`/api/reviews/${encodeURIComponent(id)}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type }),
      });
      const data = await resp.json();
      if (resp.ok && data.review) {
        onReviewUpdated(data.review);
      }
    } catch {
      // Ignore transient network errors
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !quote || !photoUrl) return;
    setSubmitting(true);
    try {
      const resp = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName,
          handle: handle || '@table33.guest',
          eventTag,
          dishTag,
          rating,
          quote,
          photoUrl,
        }),
      });
      const data = await resp.json();
      if (resp.ok && data.review) {
        onReviewAdded(data.review);
        setGuestName('');
        setHandle('');
        setQuote('');
        setComposerOpen(false);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 border-b border-[#624837]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#532136] mb-2">
              GUEST SCRAPBOOK &amp; PHOTO REVIEWS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#24160E]">
              Snapshot Memories from Our Guests
            </h2>
            <p className="text-base text-[#624837] mt-2 max-w-[62ch]">
              Tap any Polaroid card to flip between the dish photo and the guest&rsquo;s tasting
              note, react to your favourite plates, or pin your own Table 33 snapshot to the wall.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D24A24] hover:bg-[#B83C19] text-[#FFFDF4] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Camera className="w-4 h-4" />
            <span>{composerOpen ? 'Close Photo Composer' : 'Pin Your Photo Review'}</span>
          </button>
        </div>

        {composerOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="mb-10 bg-[#FFFDF4] border border-[#D24A24]/35 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-[4/4] rounded-xl overflow-hidden border border-[#624837]/15 bg-[#F7E391]/40">
                <SafeImage
                  src={photoUrl}
                  alt="Preview of guest review photo"
                  fallbackTitle={dishTag}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <label
                  htmlFor="review-photo-upload"
                  className="block text-xs font-semibold text-[#24160E] mb-1.5"
                >
                  Upload Your Supper Photo (or pick a Table 33 dish below)
                </label>
                <input
                  id="review-photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-xs text-[#624837] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#F7E391] file:text-[#24160E] file:font-semibold cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setPhotoUrl(preset.url)}
                    className={`px-2.5 py-1 text-xs rounded-lg border cursor-pointer ${
                      photoUrl === preset.url
                        ? 'bg-[#1D4294] text-[#FFFDF4] border-[#1D4294]'
                        : 'bg-[#FDF5CC] text-[#24160E] border-[#624837]/20'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#24160E]">
                Share Your Table 33 Moment
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rev-name" className="block text-xs font-semibold text-[#24160E] mb-1">
                    Your Name
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Devika Singh"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF5CC] border border-[#624837]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="rev-handle" className="block text-xs font-semibold text-[#24160E] mb-1">
                    Instagram Handle (optional)
                  </label>
                  <input
                    id="rev-handle"
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@yourhandle"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF5CC] border border-[#624837]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="rev-event" className="block text-xs font-semibold text-[#24160E] mb-1">
                    Experience Attended
                  </label>
                  <select
                    id="rev-event"
                    value={eventTag}
                    onChange={(e) => setEventTag(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF5CC] border border-[#624837]/20 text-sm"
                  >
                    <option value="Menu 01 · Monsoon Debut">Menu 01 · Monsoon Debut</option>
                    <option value="Menu 02 · Comfort Bowls">Menu 02 · Comfort Bowls</option>
                    <option value="Menu 03 · Sept Gathering">Menu 03 · Sept Gathering</option>
                    <option value="Murder Mystery Lunch">Murder Mystery Lunch</option>
                    <option value="Diwali Phool-House Supper">Diwali Phool-House Supper</option>
                    <option value="Bakehouse Pre-Order">Bakehouse Pre-Order</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rev-dish" className="block text-xs font-semibold text-[#24160E] mb-1">
                    Favourite Dish
                  </label>
                  <input
                    id="rev-dish"
                    type="text"
                    value={dishTag}
                    onChange={(e) => setDishTag(e.target.value)}
                    placeholder="e.g. Podi Corn Ribs"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF5CC] border border-[#624837]/20 text-sm"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#24160E] mb-1.5">Rating</p>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating
                            ? 'text-[#D24A24] fill-[#D24A24]'
                            : 'text-[#624837]/30'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="rev-quote" className="block text-xs font-semibold text-[#24160E] mb-1">
                  Your Tasting Note
                </label>
                <textarea
                  id="rev-quote"
                  required
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Tell future guests what stood out—the lighting, a particular bite, or the table vibe..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF5CC] border border-[#624837]/20 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-xl bg-[#1D4294] hover:bg-[#163477] text-[#FFFDF4] text-sm font-semibold transition-colors cursor-pointer"
              >
                {submitting ? 'Pinning Photo...' : 'Pin Photo Memory to Wall'}
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#A7C7E2]/35 border border-[#1D4294]/15 rounded-xl mb-8 w-fit max-w-full">
          {eventOptions.map((ev) => (
            <button
              key={ev}
              type="button"
              onClick={() => setDishFilter(ev)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                dishFilter === ev
                  ? 'bg-[#1D4294] text-[#FFFDF4]'
                  : 'text-[#24160E]/80 hover:text-[#24160E]'
              }`}
            >
              {ev}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review, index) => {
            const isFlipped = !!flippedIds[review.id];
            const palette = POLAROID_FRAMES[index % POLAROID_FRAMES.length];
            return (
              <article
                key={review.id}
                style={{ backgroundColor: palette.cardBg, borderColor: `${palette.border}33` }}
                className="border-2 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div>
                  <div className="relative aspect-[4/4] rounded-xl overflow-hidden bg-[#24160E] border border-[#624837]/12">
                    {!isFlipped ? (
                      <>
                        <SafeImage
                          src={review.photoUrl}
                          alt={`${review.dishTag} shared by ${review.guestName}`}
                          fallbackTitle={review.dishTag}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24160E]/92 via-[#24160E]/45 to-transparent p-4 text-[#FFFDF4]">
                          <p className="font-mono-tabular text-[11px] text-[#F7E391]">
                            {review.eventTag}
                          </p>
                          <p className="font-display text-lg font-semibold leading-snug">
                            {review.dishTag}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div
                        style={{ backgroundColor: palette.flipBg }}
                        className="w-full h-full p-6 flex flex-col justify-between text-[#24160E]"
                      >
                        <div>
                          <div className="flex items-center gap-1 mb-3">
                            {Array.from({ length: review.rating }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="w-4 h-4 fill-current"
                                style={{ color: palette.accent }}
                              />
                            ))}
                          </div>
                          <p className="font-display text-lg leading-relaxed">
                            &ldquo;{review.quote}&rdquo;
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#24160E]/20 text-xs text-[#24160E]/80">
                          <p className="font-semibold text-[#24160E]">
                            {review.guestName} · {review.handle}
                          </p>
                          <p className="mt-0.5">{review.verifiedPhotoNote || review.dateLabel}</p>
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleFlip(review.id)}
                      aria-label={isFlipped ? 'Show dish photo' : 'Flip card to read full review'}
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FFFDF4]/94 text-[#24160E] text-xs font-semibold hover:bg-[#F7E391] transition-colors cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>{isFlipped ? 'Photo' : 'Story'}</span>
                    </button>
                  </div>

                  <div className="mt-3.5 px-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#624837]">
                      <span className="font-semibold text-[#24160E]">{review.guestName}</span>
                      <span>{review.dateLabel}</span>
                    </div>
                    <p className="text-sm text-[#24160E]/85 mt-1.5 line-clamp-2">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#624837]/12 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleReact(review.id, 'yum')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF5CC] hover:bg-[#F7E391] text-xs font-mono-tabular text-[#24160E] transition-colors cursor-pointer"
                      aria-label="React tasty dish"
                    >
                      <Utensils className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                      <span>{review.reactions.yum}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReact(review.id, 'heart')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF5CC] hover:bg-[#F7E391] text-xs font-mono-tabular text-[#24160E] transition-colors cursor-pointer"
                      aria-label="Love this memory"
                    >
                      <Heart className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                      <span>{review.reactions.heart}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReact(review.id, 'sparkle')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF5CC] hover:bg-[#F7E391] text-xs font-mono-tabular text-[#24160E] transition-colors cursor-pointer"
                      aria-label="Sparkle vibe reaction"
                    >
                      <Sparkles className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                      <span>{review.reactions.sparkle}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFlip(review.id)}
                    style={{ color: palette.accent }}
                    className="text-xs font-semibold hover:underline cursor-pointer"
                  >
                    {isFlipped ? 'View Photo' : 'Read Note'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
