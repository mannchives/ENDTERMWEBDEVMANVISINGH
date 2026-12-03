export interface DishCourse {
  index: string;
  name: string;
  subtitle: string;
  description: string;
  image?: string;
  video?: string;
  dietaryTags: string[];
  courseType: 'Welcome Spritz' | 'Welcome Ferment' | 'Small Plate' | 'Main' | 'Comfort Bowl' | 'Dessert';
}

export interface PastMenu {
  id: string;
  edition: string;
  title: string;
  dateLabel: string;
  seasonNote: string;
  reelVideo?: string;
  highlightColor: string;
  surfaceColor: string;
  inkColor: string;
  courses: DishCourse[];
}

export interface ThemedEvent {
  id: string;
  slug: string;
  title: string;
  editionLabel: string;
  tagline: string;
  description: string;
  coverImage: string;
  secondaryImage: string;
  galleryPhotos: Array<{ src: string; label: string }>;
  dateInfo: string;
  highlights: string[];
  dossiers?: Array<{
    role: string;
    clue: string;
    menuCourse: string;
  }>;
  bookableEventId: string;
}

export interface BakehouseItem {
  id: string;
  name: string;
  category: 'Cookies' | 'Celebration Cakes' | 'Festive Hampers';
  price: number;
  unitLabel: string;
  description: string;
  image: string;
  secondaryImage?: string;
  dietaryOptions: string[];
  customizableInscription: boolean;
  leadTime: string;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  caption: string;
  category: 'Plating & Prep' | 'The Table' | 'Reels & Motion' | 'Desserts';
  type: 'image' | 'video';
  src: string;
  dateLabel: string;
  span?: 'tall' | 'wide' | 'square';
}

export interface EventSeatState {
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

export interface PreOrderCartItem {
  item: BakehouseItem;
  quantity: number;
  variant: string;
  customInscription: string;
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
  status: string;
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
