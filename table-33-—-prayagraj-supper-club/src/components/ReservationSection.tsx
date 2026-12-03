import React, { useEffect, useState } from 'react';
import {
  CalendarPlus,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  RefreshCw,
  Search,
  Users,
} from 'lucide-react';
import { ARRIVAL_WINDOWS, DIETARY_PREFERENCES, SOCIAL_LINKS } from '../data/table33Data';
import { EventSeatState, ReservationRecord } from '../types';

interface ReservationSectionProps {
  events: EventSeatState[];
  selectedEventId: string;
  onSelectEventId: (id: string) => void;
  preOrderNoteDraft: string;
  onReservationCreated: (reservation: ReservationRecord, updatedEvent: EventSeatState) => void;
}

function buildGoogleCalendarUrl(res: ReservationRecord, ev?: EventSeatState): string {
  const formatGCal = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const start = ev ? formatGCal(ev.isoStart) : formatGCal(new Date().toISOString());
  const end = ev
    ? formatGCal(ev.isoEnd)
    : formatGCal(new Date(Date.now() + 3 * 3600 * 1000).toISOString());

  const details = [
    `Reservation Code: ${res.code}`,
    `Guests: ${res.guests}`,
    `Arrival Window: ${res.arrivalWindow}`,
    `Dietary: ${res.dietaryPreferences.length ? res.dietaryPreferences.join(', ') : 'Standard'}`,
    res.allergyNotes ? `Notes: ${res.allergyNotes}` : '',
    `Instagram: @at.table33 · Chef @foodbyutkarsh`,
  ]
    .filter(Boolean)
    .join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Table 33 — ${res.eventTitle}`,
    dates: `${start}/${end}`,
    details,
    location: ev?.location || 'Table 33 Studio, Civil Lines, Prayagraj',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  events,
  selectedEventId,
  onSelectEventId,
  preOrderNoteDraft,
  onReservationCreated,
}) => {
  const [activeTab, setActiveTab] = useState<'book' | 'tracker'>('book');

  const [guests, setGuests] = useState<number>(2);
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [arrivalWindow, setArrivalWindow] = useState(ARRIVAL_WINDOWS[3]);
  const [dietary, setDietary] = useState<string[]>([]);
  const [allergyNotes, setAllergyNotes] = useState('');
  const [preOrderNotes, setPreOrderNotes] = useState(preOrderNoteDraft);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRes, setConfirmedRes] = useState<ReservationRecord | null>(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [resendingEmail, setResendingEmail] = useState(false);

  const [lookupCode, setLookupCode] = useState('T33-3301');
  const [trackedRes, setTrackedRes] = useState<ReservationRecord | null>(null);
  const [trackerMsg, setTrackerMsg] = useState<string | null>(null);
  const [loadingTracker, setLoadingTracker] = useState(false);
  const [etaMinutes, setEtaMinutes] = useState<string>('15');

  useEffect(() => {
    if (preOrderNoteDraft) {
      setPreOrderNotes(preOrderNoteDraft);
    }
  }, [preOrderNoteDraft]);

  const currentEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const toggleDietary = (item: string) => {
    setDietary((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEvent) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const resp = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: currentEvent.id,
          guests,
          guestName,
          email,
          phone,
          arrivalWindow,
          dietaryPreferences: dietary,
          allergyNotes,
          preOrderNotes,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setErrorMsg(data.error || 'Could not complete reservation.');
        return;
      }
      setConfirmedRes(data.reservation);
      setTrackedRes(data.reservation);
      setLookupCode(data.reservation.code);
      onReservationCreated(data.reservation, data.event);
    } catch {
      setErrorMsg('Network issue while reserving your seat. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (codeToFetch?: string) => {
    const code = (codeToFetch || lookupCode).trim().toUpperCase();
    if (!code) return;
    setLoadingTracker(true);
    setTrackerMsg(null);
    try {
      const resp = await fetch(`/api/reservations/${encodeURIComponent(code)}`);
      const data = await resp.json();
      if (!resp.ok) {
        setTrackedRes(null);
        setTrackerMsg(data.error || 'Reservation code not found.');
        return;
      }
      setTrackedRes(data.reservation);
    } catch {
      setTrackerMsg('Could not reach reservation tracker.');
    } finally {
      setLoadingTracker(false);
    }
  };

  const handleUpdateArrival = async (
    newStatus: ReservationRecord['arrivalStatus'],
    eta: number | null
  ) => {
    if (!trackedRes) return;
    setLoadingTracker(true);
    setTrackerMsg(null);
    try {
      const resp = await fetch(
        `/api/reservations/${encodeURIComponent(trackedRes.code)}/arrival`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            arrivalStatus: newStatus,
            arrivalEtaMinutes: eta,
          }),
        }
      );
      const data = await resp.json();
      if (resp.ok) {
        setTrackedRes(data.reservation);
        if (confirmedRes?.code === data.reservation.code) {
          setConfirmedRes(data.reservation);
        }
        setTrackerMsg(`Kitchen notified: ${data.reservation.arrivalStatus}`);
      }
    } catch {
      setTrackerMsg('Unable to update arrival status right now.');
    } finally {
      setLoadingTracker(false);
    }
  };

  const handleResendEmail = async () => {
    if (!confirmedRes) return;
    setResendingEmail(true);
    try {
      const resp = await fetch(
        `/api/reservations/${encodeURIComponent(confirmedRes.code)}/resend-email`,
        { method: 'POST' }
      );
      const data = await resp.json();
      if (resp.ok) {
        setConfirmedRes(data.reservation);
      }
    } finally {
      setResendingEmail(false);
    }
  };

  return (
    <section id="reserve" className="py-16 sm:py-24 border-b border-[#624C3C]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#1D4294] mb-2">
              RESERVATIONS &amp; ARRIVAL TRACKING
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#24160E]">
              Reserve Your Place at Table 33
            </h2>
            <p className="text-base text-[#624837] mt-2 max-w-[62ch]">
              Select an upcoming Prayagraj supper, tailor your dietary needs, receive an automated
              email confirmation with instant calendar sync, and share your live arrival window.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1.5 bg-[#A7C7E2]/35 border border-[#1D4294]/20 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('book')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'book'
                  ? 'bg-[#1D4294] text-[#FFFDF4]'
                  : 'text-[#24160E]/80 hover:text-[#24160E]'
              }`}
            >
              Book a Seat
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('tracker');
                if (!trackedRes) handleLookup(lookupCode);
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'tracker'
                  ? 'bg-[#1D4294] text-[#FFFDF4]'
                  : 'text-[#24160E]/80 hover:text-[#24160E]'
              }`}
            >
              Arrival Time Tracker
            </button>
          </div>
        </div>

        {activeTab === 'book' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#FFFDF4] border border-[#624C3C]/15 rounded-2xl p-6">
                <h3 className="font-display text-xl font-semibold text-[#261911] mb-4">
                  01. Choose a Seating
                </h3>
                <div className="space-y-3">
                  {events.map((ev) => {
                    const seatsLeft = Math.max(0, ev.totalSeats - ev.bookedSeats);
                    const isSelected = currentEvent?.id === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => onSelectEventId(ev.id)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#F7E391]/75 border-[#D24A24]'
                            : 'bg-[#FDF5CC]/60 border-[#624837]/15 hover:border-[#1D4294]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-[#624C3C] mb-1">
                          <span>{ev.theme}</span>
                          <span className="font-mono-tabular font-semibold text-[#C8431F]">
                            {seatsLeft} left
                          </span>
                        </div>
                        <p className="font-display text-lg font-semibold text-[#261911]">
                          {ev.title}
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-2 text-xs text-[#624C3C]">
                          <span>{ev.date}</span>
                          <span className="font-mono-tabular font-semibold text-[#261911]">
                            ₹{ev.pricePerSeat.toLocaleString('en-IN')}/seat
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-[#624C3C]/15 flex items-start gap-2.5 text-xs text-[#624C3C]">
                  <MapPin className="w-4 h-4 text-[#C8431F] shrink-0 mt-0.5" />
                  <span>
                    Table 33 Studio, Civil Lines, Prayagraj. Exact gate pin &amp; parking note are
                    included in your automated confirmation email and WhatsApp reminder.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {confirmedRes ? (
                <div className="bg-[#FFFDF4] border border-[#C8431F]/40 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#624C3C]/15 pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E6B43] mb-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          Reservation Confirmed ·{' '}
                          {confirmedRes.emailDispatchStatus === 'sent_smtp'
                            ? 'Automated Email Sent'
                            : 'Confirmation Email Prepared'}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#261911]">
                        See you at Table 33, {confirmedRes.guestName}
                      </h3>
                      <p className="text-sm text-[#624C3C] mt-1">
                        Code:{' '}
                        <span className="font-mono-tabular font-semibold text-[#C8431F]">
                          {confirmedRes.code}
                        </span>{' '}
                        · Sent to {confirmedRes.email}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setConfirmedRes(null)}
                      className="text-xs font-semibold text-[#624C3C] hover:text-[#261911] underline cursor-pointer"
                    >
                      Make Another Booking
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#FDF7DC]/80 border border-[#624C3C]/15 rounded-xl p-4">
                    <div>
                      <p className="text-xs text-[#624C3C]">Gathering</p>
                      <p className="font-semibold text-[#261911]">{confirmedRes.eventTitle}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#624C3C]">Date &amp; Arrival Window</p>
                      <p className="font-semibold text-[#261911]">
                        {confirmedRes.date} · {confirmedRes.arrivalWindow}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#624C3C]">Party Size</p>
                      <p className="font-semibold text-[#261911]">
                        {confirmedRes.guests} {confirmedRes.guests === 1 ? 'Guest' : 'Guests'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#624C3C]">Dietary Customisation</p>
                      <p className="font-semibold text-[#261911]">
                        {confirmedRes.dietaryPreferences.length
                          ? confirmedRes.dietaryPreferences.join(', ')
                          : 'Standard Menu'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold tracking-wider text-[#624C3C]">
                      CALENDAR SYNC &amp; AUTOMATED CONFIRMATION
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildGoogleCalendarUrl(confirmedRes, currentEvent)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF4] bg-[#C8431F] hover:bg-[#AD3717] rounded-xl transition-colors"
                      >
                        <CalendarPlus className="w-4 h-4" />
                        <span>Add to Google Calendar</span>
                      </a>

                      <a
                        href={`/api/reservations/${encodeURIComponent(confirmedRes.code)}/calendar.ics`}
                        download={`table33-${confirmedRes.code}.ics`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#261911] bg-[#F6E394] hover:bg-[#ecd67d] rounded-xl transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download .ICS (Apple / Outlook)</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setShowEmailModal((prev) => !prev)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#261911] bg-[#FFFDF4] border border-[#624C3C]/20 hover:border-[#261911] rounded-xl transition-colors cursor-pointer"
                      >
                        <Mail className="w-4 h-4" />
                        <span>{showEmailModal ? 'Hide Email Preview' : 'View Confirmation Email'}</span>
                      </button>

                      <button
                        type="button"
                        disabled={resendingEmail}
                        onClick={handleResendEmail}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#624C3C] hover:text-[#261911] rounded-xl transition-colors cursor-pointer"
                      >
                        <RefreshCw className={`w-4 h-4 ${resendingEmail ? 'animate-spin' : ''}`} />
                        <span>{resendingEmail ? 'Sending...' : 'Resend Email'}</span>
                      </button>
                    </div>
                  </div>

                  {showEmailModal && confirmedRes.emailHtmlPreview && (
                    <div className="border border-[#624C3C]/20 rounded-xl overflow-hidden bg-white">
                      <div className="px-4 py-2 bg-[#F6E394]/60 border-b border-[#624C3C]/15 text-xs text-[#261911] flex items-center justify-between">
                        <span>
                          Automated Email Dispatch · To: <strong>{confirmedRes.email}</strong>
                        </span>
                        <span className="font-mono-tabular">{confirmedRes.code}</span>
                      </div>
                      <div
                        className="p-4 max-h-[380px] overflow-y-auto"
                        dangerouslySetInnerHTML={{ __html: confirmedRes.emailHtmlPreview }}
                      />
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#624C3C]/15 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setLookupCode(confirmedRes.code);
                        setTrackedRes(confirmedRes);
                        setActiveTab('tracker');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8431F] hover:underline cursor-pointer"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Open Live Arrival Tracker for {confirmedRes.code}</span>
                    </button>

                    <a
                      href={SOCIAL_LINKS.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#261911] hover:text-[#C8431F]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Message Host on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleBookSubmit}
                  className="bg-[#FFFDF4] border border-[#624C3C]/15 rounded-2xl p-6 sm:p-8 space-y-6"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[#624C3C]/15 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#261911]">
                        02. Guest Details &amp; Dietary Preferences
                      </h3>
                      <p className="text-xs text-[#624C3C] mt-0.5">
                        Selected: {currentEvent?.title} · {currentEvent?.date}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-sm font-semibold text-[#C8431F]">
                      ₹{((currentEvent?.pricePerSeat || 1850) * guests).toLocaleString('en-IN')} total
                    </span>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-[#C8431F]/10 border border-[#C8431F]/40 text-sm text-[#9B2C12]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="res-name" className="block text-xs font-semibold text-[#261911] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Aarav Tiwari"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 font-[monospace] text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                      />
                    </div>

                    <div>
                      <label htmlFor="res-email" className="block text-xs font-semibold text-[#261911] mb-1.5">
                        Email (for confirmation &amp; calendar)
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 font-[monospace] text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                      />
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-semibold text-[#261911] mb-1.5">
                        WhatsApp / Phone Number
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98390 XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 font-[monospace] text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                      />
                    </div>

                    <div>
                      <label htmlFor="res-guests" className="block text-xs font-semibold text-[#261911] mb-1.5">
                        Number of Seats
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 6].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setGuests(num)}
                            className={`flex-1 py-2.5 text-sm font-mono-tabular font-semibold rounded-xl border transition-colors cursor-pointer ${
                              guests === num
                                ? 'bg-[#261911] text-[#FDF7DC] border-[#261911]'
                                : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/20 hover:border-[#C8431F]'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-arrival" className="block text-xs font-semibold text-[#261911] mb-1.5">
                      Planned Arrival Time Window
                    </label>
                    <select
                      id="res-arrival"
                      value={arrivalWindow}
                      onChange={(e) => setArrivalWindow(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                    >
                      {ARRIVAL_WINDOWS.map((win) => (
                        <option key={win} value={win}>
                          {win}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#261911] mb-2">
                      Dietary Preferences &amp; Kitchen Customisation
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {DIETARY_PREFERENCES.map((pref) => {
                        const active = dietary.includes(pref);
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => toggleDietary(pref)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#C8431F] text-[#FFFDF4] border-[#C8431F]'
                                : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/20 hover:border-[#C8431F]'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="res-allergy" className="block text-xs font-semibold text-[#261911] mb-1.5">
                        Allergies or Spice Notes
                      </label>
                      <input
                        id="res-allergy"
                        type="text"
                        value={allergyNotes}
                        onChange={(e) => setAllergyNotes(e.target.value)}
                        placeholder="e.g. No peanuts, mild spice"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-preorder" className="block text-xs font-semibold text-[#261911] mb-1.5">
                        Takeaway Bakehouse / Private Note
                      </label>
                      <input
                        id="res-preorder"
                        type="text"
                        value={preOrderNotes}
                        onChange={(e) => setPreOrderNotes(e.target.value)}
                        placeholder="e.g. Add 1 Eggless Cookie Tin"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#C8431F] hover:bg-[#AD3717] text-[#FFFDF4] font-semibold text-sm sm:text-base transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? 'Confirming Seat & Dispatching Email...'
                      : 'Confirm Reservation & Sync Calendar'}
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-[#FFFDF4] border border-[#624C3C]/15 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#624C3C]/15">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#261911]">
                  Live Guest Arrival Time Tracker
                </h3>
                <p className="text-sm text-[#624C3C] mt-1">
                  Share your live ETA in Prayagraj so Chef Utkarsh pours your welcome spritz and
                  bakes the focaccia right as you arrive.
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-[#C8431F] shrink-0">
                Sample code: T33-3301
              </span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#624C3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                  placeholder="Enter reservation code (e.g. T33-3301)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FDF7DC] border border-[#624C3C]/20 font-mono-tabular text-sm text-[#261911] focus:outline-2 focus:outline-[#C8431F]"
                />
              </div>
              <button
                type="button"
                onClick={() => handleLookup()}
                disabled={loadingTracker}
                className="px-5 py-2.5 rounded-xl bg-[#261911] hover:bg-[#3d291d] text-[#FDF7DC] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {loadingTracker ? 'Checking...' : 'Find Reservation'}
              </button>
            </div>

            {trackerMsg && (
              <p className="mt-4 text-sm font-medium text-[#C8431F]">{trackerMsg}</p>
            )}

            {trackedRes && (
              <div className="mt-6 pt-6 border-t border-[#624C3C]/15 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono-tabular text-xs text-[#624C3C]">
                      {trackedRes.code} · {trackedRes.date}
                    </p>
                    <h4 className="font-display text-xl font-semibold text-[#261911] mt-0.5">
                      {trackedRes.guestName} ({trackedRes.guests} Guests)
                    </h4>
                    <p className="text-sm text-[#624C3C]">
                      {trackedRes.eventTitle} · Window: {trackedRes.arrivalWindow}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-[#624C3C]">Current Arrival Status</p>
                    <p className="font-display text-lg font-semibold text-[#C8431F]">
                      {trackedRes.arrivalStatus}
                      {trackedRes.arrivalEtaMinutes !== null
                        ? ` (${trackedRes.arrivalEtaMinutes} min ETA)`
                        : ''}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(
                    [
                      { label: 'Confirmed', eta: null, icon: CheckCircle2 },
                      { label: 'En Route', eta: Number(etaMinutes) || 25, icon: Navigation },
                      { label: '15 Mins Away', eta: 15, icon: Clock },
                      { label: 'Arrived at Table 33', eta: 0, icon: Users },
                    ] as const
                  ).map((step) => {
                    const active = trackedRes.arrivalStatus === step.label;
                    const Icon = step.icon;
                    return (
                      <button
                        key={step.label}
                        type="button"
                        onClick={() => handleUpdateArrival(step.label, step.eta)}
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C8431F] text-[#FFFDF4] border-[#C8431F]'
                            : 'bg-[#FDF7DC] text-[#261911] border-[#624C3C]/20 hover:border-[#C8431F]'
                        }`}
                      >
                        <Icon className="w-4 h-4 mb-1.5" />
                        <p className="text-xs font-semibold">{step.label}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 bg-[#FDF7DC] border border-[#624C3C]/15 rounded-xl p-4">
                  <label htmlFor="eta-select" className="text-xs font-semibold text-[#261911]">
                    Custom ETA (minutes):
                  </label>
                  <select
                    id="eta-select"
                    value={etaMinutes}
                    onChange={(e) => setEtaMinutes(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-[#FFFDF4] border border-[#624C3C]/20 text-xs font-mono-tabular text-[#261911]"
                  >
                    <option value="5">5 mins</option>
                    <option value="10">10 mins</option>
                    <option value="15">15 mins</option>
                    <option value="25">25 mins</option>
                    <option value="40">40 mins (Prayagraj traffic)</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleUpdateArrival('En Route', Number(etaMinutes))}
                    className="px-3.5 py-1.5 rounded-lg bg-[#261911] text-[#FDF7DC] text-xs font-semibold cursor-pointer hover:bg-[#3e2b1e]"
                  >
                    Update Kitchen ETA
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
