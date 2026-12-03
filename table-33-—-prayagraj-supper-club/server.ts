import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'table33-db.json');

export interface ReservationRecord {
  id: string;
  code: string;
  eventId: string;
  eventTitle: string;
  date: string;
  timeSlot: string;
  arrivalWindow: string;
  arrivalStatus: 'Confirmed' | 'En Route' | '15 Mins Away' | 'Arrived at Table 33';
  arrivalEtaMinutes: number | null;
  guests: number;
  guestName: string;
  email: string;
  phone: string;
  dietaryPreferences: string[];
  allergyNotes: string;
  preOrderNotes: string;
  emailDispatchStatus: 'sent_smtp' | 'prepared_receipt';
  emailHtmlPreview: string;
  createdAt: string;
  updatedAt: string;
}

export interface PreOrderRecord {
  id: string;
  orderCode: string;
  customerName: string;
  email: string;
  phone: string;
  pickupDate: string;
  arrivalTimeSlot: string;
  dietaryMode: string;
  giftNote: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    unitPrice: number;
    variant: string;
    customInscription?: string;
  }>;
  totalAmount: number;
  status: 'Confirmed' | 'Baking Scheduled' | 'Ready for Pickup';
  createdAt: string;
}

export interface ReviewRecord {
  id: string;
  guestName: string;
  handle: string;
  eventTag: string;
  dishTag: string;
  rating: number;
  quote: string;
  photoUrl: string;
  dateLabel: string;
  reactions: {
    yum: number;
    heart: number;
    sparkle: number;
  };
  verifiedPhotoNote?: string;
}

interface EventSeatState {
  id: string;
  title: string;
  date: string;
  isoStart: string;
  isoEnd: string;
  totalSeats: number;
  bookedSeats: number;
  pricePerSeat: number;
  theme: string;
  location: string;
}

interface DatabaseSchema {
  events: EventSeatState[];
  reservations: ReservationRecord[];
  preOrders: PreOrderRecord[];
  reviews: ReviewRecord[];
}

const DEFAULT_DB: DatabaseSchema = {
  events: [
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
  ],
  reservations: [
    {
      id: 'res-sample-1',
      code: 'T33-3301',
      eventId: 'winter-harvest-supper',
      eventTitle: 'Menu 04 · Winter Harvest Table',
      date: 'Saturday, Dec 19, 2026',
      timeSlot: '7:30 PM',
      arrivalWindow: '7:20 PM – 7:35 PM',
      arrivalStatus: 'Confirmed',
      arrivalEtaMinutes: null,
      guests: 2,
      guestName: 'Ananya Verma',
      email: 'ananya.demo@example.com',
      phone: '+91 98390 00033',
      dietaryPreferences: ['Vegetarian', 'Nut-Free'],
      allergyNotes: 'No walnuts on dessert please.',
      preOrderNotes: '1x Eggless Cookie Tin for takeaway',
      emailDispatchStatus: 'prepared_receipt',
      emailHtmlPreview: '',
      createdAt: '2026-12-01T14:20:00.000Z',
      updatedAt: '2026-12-01T14:20:00.000Z',
    },
  ],
  preOrders: [],
  reviews: [
    {
      id: 'rev-1',
      guestName: 'Riya & Friends',
      handle: '@riya.allahabad',
      eventTag: 'Celebration Cake Pre-Order',
      dishTag: 'Brown Butter Celebration Cake',
      rating: 5,
      quote: 'The cake was amazing. Sab ek hi baar mein finished by everyone! The caramelized banana, flaky sea salt, and gold leaf felt straight out of a patisserie.',
      photoUrl: '/assets/aistudio/review_a55cb20b.jpg',
      dateLabel: 'November 2026',
      reactions: { yum: 42, heart: 38, sparkle: 29 },
      verifiedPhotoNote: 'Real WhatsApp guest snapshot shared with @foodbyutkarsh',
    },
    {
      id: 'rev-2',
      guestName: 'Shivangi Mishra',
      handle: '@shivangi.m',
      eventTag: 'Murder Mystery Lunch',
      dishTag: 'Confidential Dossier & Pesto Pasta',
      rating: 5,
      quote: 'Walking into Civil Lines and being handed a confidential Ex-Partner dossier over Orange Fizz was unforgettable. Best afternoon in Prayagraj!',
      photoUrl: '/assets/aistudio/themedlunch_2924722a.jpg',
      dateLabel: 'October 2026',
      reactions: { yum: 31, heart: 44, sparkle: 27 },
    },
    {
      id: 'rev-3',
      guestName: 'Pranjali & Dimple',
      handle: '@pranjali.notes',
      eventTag: 'Diwali Phool-House Supper',
      dishTag: 'Gatta Muhmara & Saffron Rice',
      rating: 5,
      quote: 'It truly felt like a Phool-house—marigolds cascading down the table, custom matchboxes, and that smoky walnut muhmara with fragrant saffron rice.',
      photoUrl: '/assets/aistudio/diwaliaesthetic4_f9b89091.jpg',
      dateLabel: 'Diwali 2026',
      reactions: { yum: 36, heart: 51, sparkle: 33 },
    },
    {
      id: 'rev-4',
      guestName: 'Aman Tiwari',
      handle: '@amantiwari_',
      eventTag: 'Menu 01 · Monsoon Debut',
      dishTag: 'Mango Basque Cheesecake',
      rating: 5,
      quote: 'From the Podi Corn Ribs with curry leaf yogurt to the silky Mango Basque at the end, every single plate arrived with a story.',
      photoUrl: '/assets/aistudio/aestheticstuff7_6403e198.jpg',
      dateLabel: 'July 2025',
      reactions: { yum: 28, heart: 34, sparkle: 19 },
    },
    {
      id: 'rev-5',
      guestName: 'Kabir Sen',
      handle: '@kabir.eats',
      eventTag: 'Menu 03 · Sept Gathering',
      dishTag: 'Jalapeño Focaccia & Crispy Olives',
      rating: 5,
      quote: 'Even detectives need good bread! Warm, pillowy focaccia right out of the oven with chilli oil and whipped pesto butter—pure magic.',
      photoUrl: '/assets/aistudio/aestheticstuff2_b1f8b3d2.jpg',
      dateLabel: 'September 2026',
      reactions: { yum: 39, heart: 26, sparkle: 22 },
    },
    {
      id: 'rev-6',
      guestName: 'Meera Kapoor',
      handle: '@meera.k',
      eventTag: 'Bakehouse Pre-Order',
      dishTag: '100% Eggless Cookie Tin',
      rating: 5,
      quote: 'Ordered the eggless couverture chocolate tin for a family tea—gooey centre, crisp edges, and not overly sweet. Already pre-ordering two more!',
      photoUrl: '/assets/aistudio/order_egglesscookietin_4873305c.webp',
      dateLabel: 'October 2026',
      reactions: { yum: 47, heart: 40, sparkle: 31 },
    },
  ],
};

function ensureDb(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    return {
      events: parsed.events?.length ? parsed.events : DEFAULT_DB.events,
      reservations: parsed.reservations || [],
      preOrders: parsed.preOrders || [],
      reviews: parsed.reviews?.length ? parsed.reviews : DEFAULT_DB.reviews,
    };
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
}

function saveDb(db: DatabaseSchema) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

function buildConfirmationEmailHtml(res: Omit<ReservationRecord, 'emailHtmlPreview' | 'emailDispatchStatus'>): string {
  const dietaryText = res.dietaryPreferences.length > 0 ? res.dietaryPreferences.join(', ') : 'Standard Menu (No restrictions)';
  return `
  <div style="font-family: 'Plus Jakarta Sans', Georgia, sans-serif; background:#FDF8E7; padding:32px; color:#2A1D15; max-width:600px; margin:0 auto; border:1px solid #E5D49A; border-radius:16px;">
    <div style="border-bottom:1px solid #E5D49A; padding-bottom:16px; margin-bottom:20px;">
      <p style="margin:0; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; color:#C84B24; font-weight:700;">TABLE 33 · PRAYAGRAJ SUPPER CLUB</p>
      <h1 style="margin:8px 0 4px; font-size:26px; font-family:Georgia, serif; color:#2A1D15;">Your Seat Is Reserved, ${res.guestName}</h1>
      <p style="margin:0; font-size:14px; color:#6B5744;">Reservation Code: <strong style="color:#C84B24;">${res.code}</strong></p>
    </div>
    <table style="width:100%; border-collapse:collapse; font-size:14px; margin-bottom:20px;">
      <tr><td style="padding:8px 0; color:#6B5744;">Experience</td><td style="padding:8px 0; font-weight:600; text-align:right;">${res.eventTitle}</td></tr>
      <tr><td style="padding:8px 0; color:#6B5744;">Date &amp; Seating</td><td style="padding:8px 0; font-weight:600; text-align:right;">${res.date} · ${res.timeSlot}</td></tr>
      <tr><td style="padding:8px 0; color:#6B5744;">Arrival Window</td><td style="padding:8px 0; font-weight:600; text-align:right;">${res.arrivalWindow}</td></tr>
      <tr><td style="padding:8px 0; color:#6B5744;">Guests</td><td style="padding:8px 0; font-weight:600; text-align:right;">${res.guests} ${res.guests === 1 ? 'Guest' : 'Guests'}</td></tr>
      <tr><td style="padding:8px 0; color:#6B5744;">Dietary Notes</td><td style="padding:8px 0; font-weight:600; text-align:right;">${dietaryText}</td></tr>
    </table>
    ${res.allergyNotes ? `<p style="background:#FFFDF5; border:1px solid #E5D49A; padding:12px; border-radius:10px; font-size:13px;"><strong>Kitchen Note:</strong> ${res.allergyNotes}</p>` : ''}
    ${res.preOrderNotes ? `<p style="background:#FFFDF5; border:1px solid #E5D49A; padding:12px; border-radius:10px; font-size:13px;"><strong>Pre-Order Add-on:</strong> ${res.preOrderNotes}</p>` : ''}
    <p style="font-size:13px; color:#6B5744; line-height:1.6; margin-top:20px;">
      Venue: Table 33 Studio, Civil Lines, Prayagraj (exact gate pin shared 24h prior via WhatsApp).<br/>
      Running late? Use your code <strong>${res.code}</strong> in the Arrival Tracker so Chef Utkarsh times your courses fresh.
    </p>
    <p style="font-size:12px; color:#8A735C; margin-top:24px;">Warmly,<br/>Chef Utkarsh · @at.table33 · @foodbyutkarsh</p>
  </div>`;
}

async function trySendSmtpEmail(to: string, subject: string, html: string): Promise<'sent_smtp' | 'prepared_receipt'> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    return 'prepared_receipt';
  }
  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Table 33 Prayagraj <${user}>`,
      to,
      subject,
      html,
    });
    return 'sent_smtp';
  } catch (err) {
    console.warn('SMTP dispatch failed, falling back to prepared receipt:', err);
    return 'prepared_receipt';
  }
}

function formatIcsDate(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function buildIcsContent(res: ReservationRecord, ev?: EventSeatState): string {
  const start = ev ? formatIcsDate(ev.isoStart) : formatIcsDate(new Date().toISOString());
  const end = ev ? formatIcsDate(ev.isoEnd) : formatIcsDate(new Date(Date.now() + 3 * 3600 * 1000).toISOString());
  const dietary = res.dietaryPreferences.length ? res.dietaryPreferences.join(', ') : 'Standard';
  const description = [
    `Reservation Code: ${res.code}`,
    `Guests: ${res.guests}`,
    `Arrival Window: ${res.arrivalWindow}`,
    `Dietary: ${dietary}`,
    res.allergyNotes ? `Allergy Notes: ${res.allergyNotes}` : '',
    `Instagram: @at.table33 | Chef @foodbyutkarsh`,
  ]
    .filter(Boolean)
    .join('\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Table 33 Prayagraj//Supper Club//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${res.code}@table33.prayagraj`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Table 33 — ${res.eventTitle}`,
    `LOCATION:${ev?.location || 'Table 33 Studio, Civil Lines, Prayagraj'}`,
    `DESCRIPTION:${description}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, club: 'Table 33 Prayagraj' });
  });

  app.get('/api/events', (_req, res) => {
    const db = ensureDb();
    res.json({ events: db.events });
  });

  app.get('/api/reservations', (_req, res) => {
    const db = ensureDb();
    res.json({ reservations: db.reservations });
  });

  app.get('/api/reservations/:code', (req, res) => {
    const db = ensureDb();
    const code = req.params.code.trim().toUpperCase();
    const found = db.reservations.find((r) => r.code.toUpperCase() === code);
    if (!found) {
      return res.status(404).json({ error: 'Reservation code not found.' });
    }
    return res.json({ reservation: found });
  });

  app.post('/api/reservations', async (req, res) => {
    const {
      eventId,
      guests,
      guestName,
      email,
      phone,
      arrivalWindow,
      dietaryPreferences,
      allergyNotes,
      preOrderNotes,
    } = req.body || {};

    if (!eventId || !guestName || !email || !phone) {
      return res.status(400).json({ error: 'Please provide event, name, email, and phone.' });
    }

    const db = ensureDb();
    const ev = db.events.find((e) => e.id === eventId);
    if (!ev) {
      return res.status(404).json({ error: 'Selected supper event not found.' });
    }

    const seatCount = Math.max(1, Math.min(8, Number(guests) || 2));
    if (ev.bookedSeats + seatCount > ev.totalSeats) {
      return res.status(409).json({
        error: `Only ${Math.max(0, ev.totalSeats - ev.bookedSeats)} seats remaining for this supper.`,
      });
    }

    const code = `T33-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();
    const baseRecord = {
      id: `res-${Date.now()}`,
      code,
      eventId: ev.id,
      eventTitle: ev.title,
      date: ev.date,
      timeSlot: ev.isoStart.includes('T13:') ? '1:00 PM' : '7:30 PM',
      arrivalWindow: arrivalWindow || (ev.isoStart.includes('T13:') ? '12:50 PM – 1:10 PM' : '7:20 PM – 7:35 PM'),
      arrivalStatus: 'Confirmed' as const,
      arrivalEtaMinutes: null,
      guests: seatCount,
      guestName: String(guestName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      dietaryPreferences: Array.isArray(dietaryPreferences) ? dietaryPreferences : [],
      allergyNotes: String(allergyNotes || '').trim(),
      preOrderNotes: String(preOrderNotes || '').trim(),
      createdAt: now,
      updatedAt: now,
    };

    const htmlPreview = buildConfirmationEmailHtml(baseRecord);
    const dispatchStatus = await trySendSmtpEmail(
      baseRecord.email,
      `Table 33 Confirmation (${code}) — ${ev.title}`,
      htmlPreview
    );

    const record: ReservationRecord = {
      ...baseRecord,
      emailDispatchStatus: dispatchStatus,
      emailHtmlPreview: htmlPreview,
    };

    ev.bookedSeats += seatCount;
    db.reservations.unshift(record);
    saveDb(db);

    return res.status(201).json({ reservation: record, event: ev });
  });

  app.post('/api/reservations/:code/resend-email', async (req, res) => {
    const db = ensureDb();
    const code = req.params.code.trim().toUpperCase();
    const found = db.reservations.find((r) => r.code.toUpperCase() === code);
    if (!found) {
      return res.status(404).json({ error: 'Reservation not found.' });
    }
    const html = found.emailHtmlPreview || buildConfirmationEmailHtml(found);
    const status = await trySendSmtpEmail(found.email, `Table 33 Confirmation (${found.code})`, html);
    found.emailDispatchStatus = status;
    found.emailHtmlPreview = html;
    found.updatedAt = new Date().toISOString();
    saveDb(db);
    return res.json({ reservation: found, resentAt: found.updatedAt });
  });

  app.patch('/api/reservations/:code/arrival', (req, res) => {
    const db = ensureDb();
    const code = req.params.code.trim().toUpperCase();
    const found = db.reservations.find((r) => r.code.toUpperCase() === code);
    if (!found) {
      return res.status(404).json({ error: 'Reservation code not found.' });
    }
    const { arrivalStatus, arrivalEtaMinutes, arrivalWindow } = req.body || {};
    const allowedStatuses = ['Confirmed', 'En Route', '15 Mins Away', 'Arrived at Table 33'];
    if (arrivalStatus && allowedStatuses.includes(arrivalStatus)) {
      found.arrivalStatus = arrivalStatus;
    }
    if (arrivalEtaMinutes !== undefined) {
      found.arrivalEtaMinutes = arrivalEtaMinutes === null ? null : Number(arrivalEtaMinutes);
    }
    if (arrivalWindow) {
      found.arrivalWindow = String(arrivalWindow);
    }
    found.updatedAt = new Date().toISOString();
    saveDb(db);
    return res.json({ reservation: found });
  });

  app.get('/api/reservations/:code/calendar.ics', (req, res) => {
    const db = ensureDb();
    const code = req.params.code.trim().toUpperCase();
    const found = db.reservations.find((r) => r.code.toUpperCase() === code);
    if (!found) {
      return res.status(404).send('Reservation not found');
    }
    const ev = db.events.find((e) => e.id === found.eventId);
    const ics = buildIcsContent(found, ev);
    res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="table33-${found.code}.ics"`);
    return res.send(ics);
  });

  app.get('/api/preorders', (_req, res) => {
    const db = ensureDb();
    res.json({ preOrders: db.preOrders });
  });

  app.post('/api/preorders', async (req, res) => {
    const { customerName, email, phone, pickupDate, arrivalTimeSlot, dietaryMode, giftNote, items } = req.body || {};
    if (!customerName || !phone || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Please include your name, phone number, and at least one item.' });
    }
    const db = ensureDb();
    const totalAmount = items.reduce(
      (sum: number, item: { unitPrice: number; quantity: number }) =>
        sum + Number(item.unitPrice || 0) * Math.max(1, Number(item.quantity || 1)),
      0
    );
    const order: PreOrderRecord = {
      id: `po-${Date.now()}`,
      orderCode: `BAKE-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: String(customerName).trim(),
      email: String(email || '').trim(),
      phone: String(phone).trim(),
      pickupDate: String(pickupDate || 'This Weekend'),
      arrivalTimeSlot: String(arrivalTimeSlot || '4:00 PM – 5:00 PM'),
      dietaryMode: String(dietaryMode || '100% Eggless'),
      giftNote: String(giftNote || '').trim(),
      items,
      totalAmount,
      status: 'Baking Scheduled',
      createdAt: new Date().toISOString(),
    };
    db.preOrders.unshift(order);
    saveDb(db);

    if (order.email) {
      const html = `
        <div style="font-family:sans-serif; background:#FDF8E7; padding:24px; color:#2A1D15; border-radius:12px;">
          <h2 style="margin-top:0; color:#C84B24;">Table 33 Bakehouse Pre-Order Confirmed (${order.orderCode})</h2>
          <p>Hi ${order.customerName}, we have scheduled your small-batch bake for <strong>${order.pickupDate}</strong> (${order.arrivalTimeSlot}).</p>
          <p><strong>Dietary Preference:</strong> ${order.dietaryMode}</p>
          <p><strong>Total:</strong> ₹${order.totalAmount.toLocaleString('en-IN')}</p>
        </div>`;
      await trySendSmtpEmail(order.email, `Table 33 Pre-Order (${order.orderCode})`, html);
    }

    return res.status(201).json({ preOrder: order });
  });

  app.get('/api/reviews', (_req, res) => {
    const db = ensureDb();
    res.json({ reviews: db.reviews });
  });

  app.post('/api/reviews', (req, res) => {
    const { guestName, handle, eventTag, dishTag, rating, quote, photoUrl } = req.body || {};
    if (!guestName || !quote || !photoUrl) {
      return res.status(400).json({ error: 'Guest name, photo, and tasting memory are required.' });
    }
    const db = ensureDb();
    const newReview: ReviewRecord = {
      id: `rev-${Date.now()}`,
      guestName: String(guestName).trim(),
      handle: String(handle || '@table33.guest').trim(),
      eventTag: String(eventTag || 'Table 33 Supper').trim(),
      dishTag: String(dishTag || 'Chef Tasting').trim(),
      rating: Math.max(1, Math.min(5, Number(rating) || 5)),
      quote: String(quote).trim(),
      photoUrl: String(photoUrl),
      dateLabel: 'December 2026',
      reactions: { yum: 1, heart: 1, sparkle: 1 },
    };
    db.reviews.unshift(newReview);
    saveDb(db);
    return res.status(201).json({ review: newReview });
  });

  app.post('/api/reviews/:id/react', (req, res) => {
    const { type } = req.body || {};
    if (!['yum', 'heart', 'sparkle'].includes(type)) {
      return res.status(400).json({ error: 'Invalid reaction type.' });
    }
    const db = ensureDb();
    const found = db.reviews.find((r) => r.id === req.params.id);
    if (!found) {
      return res.status(404).json({ error: 'Review not found.' });
    }
    found.reactions[type as 'yum' | 'heart' | 'sparkle'] += 1;
    saveDb(db);
    return res.json({ review: found });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Table 33 Prayagraj server listening on http://localhost:${PORT}`);
  });
}

startServer();
