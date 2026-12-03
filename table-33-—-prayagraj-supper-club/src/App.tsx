/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenusSection } from './components/MenusSection';
import { Navbar } from './components/Navbar';
import { NavigationMascot } from './components/NavigationMascot';
import { PreOrderSection } from './components/PreOrderSection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { EventSeatState, ReservationRecord, ReviewRecord } from './types';

const FALLBACK_EVENTS: EventSeatState[] = [
  {
    id: 'winter-harvest-supper',
    title: 'Menu 04 · Winter Harvest Table',
    date: 'Saturday, Dec 19, 2026',
    isoStart: '2026-12-19T19:30:00+05:30',
    isoEnd: '2026-12-19T22:30:00+05:30',
    totalSeats: 14,
    bookedSeats: 9,
    pricePerSeat: 1850,
    theme: 'Seasonal Five-Course Supper',
    location: 'Table 33 Studio, Civil Lines, Prayagraj',
  },
  {
    id: 'murder-mystery-encore',
    title: 'A Murder Mystery Lunch (Menu 05 Encore)',
    date: 'Sunday, Dec 27, 2026',
    isoStart: '2026-12-27T13:00:00+05:30',
    isoEnd: '2026-12-27T16:30:00+05:30',
    totalSeats: 12,
    bookedSeats: 8,
    pricePerSeat: 2100,
    theme: 'Interactive Detective Lunch · Confidential Dossiers',
    location: 'Table 33 Studio, Civil Lines, Prayagraj',
  },
  {
    id: 'diwali-phool-house-encore',
    title: 'Phool-House Festive Tasting Night',
    date: 'Saturday, Jan 09, 2027',
    isoStart: '2027-01-09T19:30:00+05:30',
    isoEnd: '2027-01-09T22:45:00+05:30',
    totalSeats: 14,
    bookedSeats: 6,
    pricePerSeat: 2200,
    theme: 'Marigold & Saffron Supper Club',
    location: 'Table 33 Studio, Civil Lines, Prayagraj',
  },
];

export default function App() {
  const [events, setEvents] = useState<EventSeatState[]>(FALLBACK_EVENTS);
  const [selectedEventId, setSelectedEventId] = useState<string>(FALLBACK_EVENTS[0].id);
  const [preOrderNoteDraft, setPreOrderNoteDraft] = useState<string>('');
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [evRes, revRes] = await Promise.all([fetch('/api/events'), fetch('/api/reviews')]);
        if (evRes.ok) {
          const evData = await evRes.json();
          if (Array.isArray(evData.events) && evData.events.length > 0) {
            setEvents(evData.events);
          }
        }
        if (revRes.ok) {
          const revData = await revRes.json();
          if (Array.isArray(revData.reviews)) {
            setReviews(revData.reviews);
          }
        }
      } catch {
        // Fallback already initialized
      }
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    const sectionIds = ['top', 'menus', 'events', 'reserve', 'pre-order', 'reviews', 'gallery'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToReserve = (eventId?: string) => {
    if (eventId) {
      setSelectedEventId(eventId);
    }
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestPrivateMenu = (menuTitle: string) => {
    setPreOrderNoteDraft(`Private Table Inquiry for ${menuTitle}`);
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReservationCreated = (
    _reservation: ReservationRecord,
    updatedEvent: EventSeatState
  ) => {
    setEvents((prev) => prev.map((ev) => (ev.id === updatedEvent.id ? updatedEvent : ev)));
  };

  const nextEventSeatsLeft = events[0]
    ? Math.max(0, events[0].totalSeats - events[0].bookedSeats)
    : 5;

  return (
    <div className="min-h-screen bg-[#FDF5CC] text-[#24160E]">
      <Navbar onBookClick={() => scrollToReserve()} />

      <main>
        <HeroSection
          onReserveSeat={() => scrollToReserve()}
          onExploreMenus={() =>
            document.getElementById('menus')?.scrollIntoView({ behavior: 'smooth' })
          }
          nextEventSeatsLeft={nextEventSeatsLeft}
        />

        <MenusSection onRequestPrivateMenu={handleRequestPrivateMenu} />

        <EventsSection
          events={events}
          onBookEvent={(evId) => scrollToReserve(evId)}
          onJumpToPreOrder={() =>
            document.getElementById('pre-order')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <ReservationSection
          events={events}
          selectedEventId={selectedEventId}
          onSelectEventId={setSelectedEventId}
          preOrderNoteDraft={preOrderNoteDraft}
          onReservationCreated={handleReservationCreated}
        />

        <PreOrderSection
          onAttachPreOrderNote={(summary) => setPreOrderNoteDraft(summary)}
        />

        <ReviewsSection
          reviews={reviews}
          onReviewAdded={(newRev) => setReviews((prev) => [newRev, ...prev])}
          onReviewUpdated={(updated) =>
            setReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r)))
          }
        />

        <GallerySection />
      </main>

      <Footer />

      <NavigationMascot activeSection={activeSection} />
    </div>
  );
}
