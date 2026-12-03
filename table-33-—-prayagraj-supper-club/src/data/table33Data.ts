import {
  BakehouseItem,
  GalleryMediaItem,
  PastMenu,
  ThemedEvent,
} from '../types';

export const SOCIAL_LINKS = {
  instagramClub: 'https://www.instagram.com/at.table33',
  instagramChef: 'https://www.instagram.com/foodbyutkarsh',
  whatsapp: 'https://walink.me/fho8k8',
  clubHandle: '@at.table33',
  chefHandle: '@foodbyutkarsh',
  city: 'Civil Lines, Prayagraj',
};

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/logo_ebe064a4.jpg',
  heroOpening: '/assets/aistudio/openingpage_1f6cbf46.webp',
  chefPlating: '/assets/aistudio/chefutkarsh_fce8b8bb.webp',
  orderHero: '/assets/aistudio/order_mainphoto_48e4367b.webp',
};

export const PAST_MENUS: PastMenu[] = [
  {
    id: 'menu-01',
    edition: 'MENU 01',
    title: 'An Afternoon at Table 33 — The Monsoon Debut',
    dateLabel: 'July 12, 2025',
    seasonNote:
      'Five courses built around bright tropical acidity, toasted south-Indian spices, jamun butter, and peak-season mangoes.',
    reelVideo: '/assets/aistudio/menu1video_51830b52.mp4',
    highlightColor: '#D24A24',
    surfaceColor: '#F7E391',
    inkColor: '#24160E',
    courses: [
      {
        index: '{01}',
        name: 'Pineapple Spritz',
        subtitle: 'Dehydrated pineapple · black salt · sparkling fizz',
        description:
          'A bright, effervescent cooler balancing tropical sweetness with a savoury, salty edge.',
        image: '/assets/aistudio/menu1_pineapplepsritz_364c6606.webp',
        dietaryTags: ['Vegan', 'Eggless', 'Gluten-Free'],
        courseType: 'Welcome Spritz',
      },
      {
        index: '{02}',
        name: 'Podi Corn Ribs',
        subtitle: 'Spice-dusted corn · cooling yogurt · curry leaf tadka',
        description:
          'Crisp, spice-dusted corn served with cooling yogurt and fragrant curry leaf tadka.',
        image: '/assets/aistudio/menu1_podicornribs_d09242da.webp',
        dietaryTags: ['Vegetarian', 'Gluten-Free', 'Jain Adaptable'],
        courseType: 'Small Plate',
      },
      {
        index: '{03}',
        name: 'Bánh Mì',
        subtitle: 'Jamun butter · sharp pickles · umami mushrooms',
        description:
          'A playful take on the classic, layered with sweet-tart jamun butter, sharp pickles and umami-rich mushrooms.',
        image: '/assets/aistudio/menu1_banhmi_ef84b74a.webp',
        dietaryTags: ['Vegetarian', 'Eggless Brioche'],
        courseType: 'Small Plate',
      },
      {
        index: '{04}',
        name: 'Muhmara with Saffron Rice',
        subtitle: 'Gram flour dumplings · pepper-walnut curry · saffron',
        description:
          'Tender gram flour dumplings in a smoky pepper-walnut curry with fragrant saffron rice.',
        image: '/assets/aistudio/menu1_muhmara_with_saffron_rice_3d2a57aa.webp',
        dietaryTags: ['Vegetarian', 'Eggless', 'Contains Walnuts'],
        courseType: 'Main',
      },
      {
        index: '{05}',
        name: 'Mango Basque',
        subtitle: 'Caramelized burnt crust · peak-season Alfonso mango',
        description: 'Silky burnt Basque cheesecake finished with peak-season mangoes.',
        image: '/assets/aistudio/menu1_mangobasque_e1d19751.webp',
        dietaryTags: ['Vegetarian', 'Gluten-Free', 'Eggless Option'],
        courseType: 'Dessert',
      },
    ],
  },
  {
    id: 'menu-02',
    edition: 'MENU 02',
    title: 'Rainy Evenings & Comfort Bowls',
    dateLabel: '15–16 August, 2025',
    seasonNote:
      'Warming ginger spritzes, smoky Korean chilli corn, velvety miso peanut ramen, and nutty brown butter banana caramel cake.',
    highlightColor: '#532136',
    surfaceColor: '#A7C7E2',
    inkColor: '#24160E',
    courses: [
      {
        index: '{01}',
        name: 'Plum Citrus Spritz',
        subtitle: 'Ripe plum · warming ginger · fresh orange peel',
        description:
          'A refreshing spritz balancing ripe plum sweetness with warming ginger and lively bubbles.',
        image: '/assets/aistudio/menu2_plumcitrusspritz_baf34378.webp',
        dietaryTags: ['Vegan', 'Gluten-Free'],
        courseType: 'Welcome Spritz',
      },
      {
        index: '{02}',
        name: 'Garden on Crisp',
        subtitle: 'Whipped avocado · crisp rice paper · toasted sesame',
        description:
          'Creamy whipped avocado atop a delicate crisp, finished with cool cucumber, toasted sesame, fresh lime, and fragrant herbs.',
        image: '/assets/aistudio/menu2_gardenoncrisp_593467aa.webp',
        dietaryTags: ['Vegan', 'Gluten-Free', 'Jain Adaptable'],
        courseType: 'Small Plate',
      },
      {
        index: '{03}',
        name: 'Korean Corn Ribs',
        subtitle: 'Smoky Korean chilli · cool sour cream · lime',
        description:
          'Sweet roasted corn coated in smoky Korean chilli, served with cool sour cream for the perfect balance of spice and tang.',
        image: '/assets/aistudio/menu2_koreancornribs_dc3f769e.webp',
        dietaryTags: ['Vegetarian', 'Gluten-Free'],
        courseType: 'Small Plate',
      },
      {
        index: '{04}',
        name: 'Miso Peanut Ramen',
        subtitle: 'Rich miso-peanut broth · crispy tofu · seasonal greens',
        description:
          'A rich, creamy miso ramen with noodles, seasonal vegetables, crispy tofu, and delicate nori for the ultimate monsoon comfort bowl.',
        image: '/assets/aistudio/menu2_misopeanutramen_ff51919b.webp',
        dietaryTags: ['Vegan', 'Contains Peanuts & Soy'],
        courseType: 'Comfort Bowl',
      },
      {
        index: '{05}',
        name: 'Brown Butter Cake',
        subtitle: 'Silky cream cheese · banana caramel · roasted walnuts',
        description:
          'Nutty brown butter cake layered with silky cream cheese, banana caramel, and roasted walnuts for a warm, indulgent finish.',
        image: '/assets/aistudio/menu2_brownbuttercake_d84587b9.webp',
        dietaryTags: ['Vegetarian', 'Eggless Available'],
        courseType: 'Dessert',
      },
    ],
  },
  {
    id: 'menu-03',
    edition: 'MENU 03',
    title: 'The Mediterranean Bread & Pasta Table',
    dateLabel: 'September 2026',
    seasonNote:
      'A slow candlelit evening opening with fermented Red Globe grape & rosemary spritz, followed by crispy panko olives, warm pillowy focaccia, and brown-butter rigatoni.',
    reelVideo: '/assets/aistudio/menu3_focciaandbutter_6e2eb4da.mp4',
    highlightColor: '#1D4294',
    surfaceColor: '#D7E8BF',
    inkColor: '#24160E',
    courses: [
      {
        index: '{01}',
        name: 'Red Globe',
        subtitle: 'Red grape · rosemary · slowly fermented spritz',
        description:
          'Red grape and rosemary, slowly fermented for depth, with a tangy and refreshing finish.',
        video:
          '/assets/aistudio/SaveInta.com_AQPaKNV6wBvXmUv99MYWmuRO2j8TTKvr5awqwlVK4JxxBXQuA921fMM1LQ1LzgaClf5CkogBd3LK1WkKRlH7Zp8mm2UcIPSD-MsZ5AE_0521f025.mp4',
        dietaryTags: ['Vegan', 'Eggless', 'Zero-Proof Ferment'],
        courseType: 'Welcome Ferment',
      },
      {
        index: '{02}',
        name: 'Crispy Olives',
        subtitle: 'Panko-crusted olives · garlic confit · vinegar emulsion',
        description:
          'Panko crusted olives, fried until golden, served over garlic confit and a bright vinegar emulsion.',
        image: '/assets/aistudio/menu3_crispyolive_c531d1ed.jpg',
        dietaryTags: ['Vegetarian', 'Eggless'],
        courseType: 'Small Plate',
      },
      {
        index: '{03}',
        name: 'Focaccia & Butter',
        subtitle: 'Warm house focaccia · whipped butter · basil pesto',
        description:
          'Warm, pillowy focaccia, baked in-house and served with whipped butter and bright pesto.',
        video: '/assets/aistudio/menu3_focciaandbutter_6e2eb4da.mp4',
        image: '/assets/aistudio/aestheticstuff2_b1f8b3d2.jpg',
        dietaryTags: ['Vegetarian', '100% Eggless'],
        courseType: 'Small Plate',
      },
      {
        index: '{04}',
        name: 'Rigatoni in Brown Butter Béchamel',
        subtitle: 'Sundried tomato pesto · brown butter béchamel · aged parmesan',
        description:
          'Rigatoni tossed in rich sundried tomato pesto and velvety brown butter béchamel with toasted walnuts and parmesan.',
        image: '/assets/aistudio/menu3_rigatoni_819b8d67.jpg',
        dietaryTags: ['Vegetarian', 'Jain Sauce Option'],
        courseType: 'Main',
      },
    ],
  },
];

export const THEMED_EVENTS: ThemedEvent[] = [
  {
    id: 'murder-mystery',
    slug: 'murder-mystery',
    title: 'A Murder Mystery Lunch',
    editionLabel: 'Hosted by Table 33 · Menu 05',
    tagline: 'Confidential character dossiers, candlelit clues, and five suspiciously delicious courses.',
    description:
      'Every guest arrives to find a sealed "CONFIDENTIAL" dossier at their place setting—are you The Colleague, The Neighbour, The Ex-Partner, The Business Partner, or The Best Friend? Between pours of Orange Fizz, rosemary roasted grapes, and jalapeño focaccia, alliances shift until berry-crowned vanilla cake reveals the culprit.',
    coverImage: '/assets/aistudio/themedlunch_2924722a.jpg',
    secondaryImage: '/assets/aistudio/themedlunch2_dc0fe5da.jpg',
    galleryPhotos: [
      {
        src: '/assets/aistudio/themedlunch_2924722a.jpg',
        label: 'Confidential Dossiers & Menu 05',
      },
      {
        src: '/assets/aistudio/aestheticstuff_7153bbe4.jpg',
        label: 'Course 02 · Roasted Grapes Crostini',
      },
      {
        src: '/assets/aistudio/aestheticstuff2_b1f8b3d2.jpg',
        label: 'Course 03 · Detectives Need Good Bread',
      },
      {
        src: '/assets/aistudio/themedlunch2_dc0fe5da.jpg',
        label: 'Course 05 · A Sweet End Berry Cake',
      },
    ],
    dateInfo: 'Encore Seating: Sunday, Dec 27, 2026 · 1:00 PM',
    highlights: [
      'Sealed character dossiers & clue envelopes at each seat',
      '5-Course Menu 05: Orange Fizz · Rosemary Roasted Grapes · Jalapeño Focaccia · Pesto Pasta · Berry Gold-Leaf Cake',
      'Interactive tabletop deduction across 12 intimate seats',
    ],
    dossiers: [
      {
        role: 'The Ex-Partner',
        clue: 'Last seen near the pantry holding a gold bar prop and an unfinished glass of Orange Fizz.',
        menuCourse: 'Course 01 · Orange Fizz & Ginger Ale',
      },
      {
        role: 'The Business Partner',
        clue: 'Claimed they were admiring the rosemary roasted grapes when the lights flickered.',
        menuCourse: 'Course 02 · Rosemary Roasted Grapes on Whipped Cheese',
      },
      {
        role: 'The Neighbour',
        clue: 'Could not resist sneaking an extra slice of warm jalapeño focaccia during interrogation.',
        menuCourse: 'Course 03 · Pillowy Focaccia & Chilli Oil',
      },
      {
        role: 'The Best Friend',
        clue: 'Alibi checked out—until berry compote was spotted beside the final clue card.',
        menuCourse: 'Course 05 · Vanilla Sponge, Cream Cheese & Gold-Leaf Berries',
      },
    ],
    bookableEventId: 'murder-mystery-encore',
  },
  {
    id: 'diwali-phool-house',
    slug: 'diwali-phool-house',
    title: 'Diwali Phool-House Supper & Hampers',
    editionLabel: 'Festive Edition · Sold-Out Tradition',
    tagline: 'Marigold garlands, brass vessels with tuberoses, custom Table 33 matchboxes, and warm Indian-accented courses.',
    description:
      'Our dining table transformed into a glowing marigold and tuberose Phool-house. Guests dined by tealight alongside bespoke Table 33 matchboxes, saffron rice with smoky Gatta Muhmara, and finished with spiced carrot-halwa tart topped with vanilla ice cream & candied orange.',
    coverImage: '/assets/aistudio/diwaliaesthetic4_f9b89091.jpg',
    secondaryImage: '/assets/aistudio/diwaliaesthetic2_0add2529.jpg',
    galleryPhotos: [
      {
        src: '/assets/aistudio/diwaliaesthetic4_f9b89091.jpg',
        label: "It's a Phool-House Table",
      },
      {
        src: '/assets/aistudio/diwaliaesthetic2_0add2529.jpg',
        label: 'Marigolds, Tuberoses & Placecards',
      },
      {
        src: '/assets/aistudio/diwaliaesthetic_af121483.jpg',
        label: 'Custom Table 33 Matchboxes',
      },
      {
        src: '/assets/aistudio/diwaliaesthetic3_29dcbc47.jpg',
        label: 'Diwali Wali Sweetness Dessert',
      },
    ],
    dateInfo: 'Winter Phool-House Encore: Saturday, Jan 09, 2027 · 7:30 PM',
    highlights: [
      'Hand-strung marigold & rajnigandha table installation with personalized placecards',
      'Custom-illustrated Table 33 Diwali matchboxes as keepsakes',
      'Signature Classic Hampers (5 cookies, Podi Masala Nuts, tealights) & Festive Cookie Tins',
    ],
    bookableEventId: 'diwali-phool-house-encore',
  },
];

export const BAKEHOUSE_ITEMS: BakehouseItem[] = [
  {
    id: 'eggless-cookie-tin',
    name: '100% Eggless Couverture Cookie Tin',
    category: 'Cookies',
    price: 600,
    unitLabel: 'Per Tin (650g)',
    description:
      'An indulgent, bake-in-tin gooey skillet cookie crafted with premium couverture dark chocolate chunks and brown butter.',
    image: '/assets/aistudio/order_egglesscookietin_4873305c.webp',
    dietaryOptions: ['100% Eggless', 'Nut-Free Option'],
    customizableInscription: false,
    leadTime: '24 hrs notice',
  },
  {
    id: 'brown-butter-celebration-cake',
    name: 'Brown Butter Banana Caramel Cake',
    category: 'Celebration Cakes',
    price: 1650,
    unitLabel: '750g Celebration Cake',
    description:
      'Nutty brown butter sponge layered with dark chocolate chunks, banana caramel, chocolate-coated walnuts, bruleed banana, flaky sea salt & edible gold leaf.',
    image: '/assets/aistudio/order_brown_buttercake_fb34720b.jpg',
    secondaryImage: '/assets/aistudio/order_brownbuttercake2_64240872.jpg',
    dietaryOptions: ['Eggless', 'Classic', 'No-Walnut Option'],
    customizableInscription: true,
    leadTime: '48 hrs notice',
  },
  {
    id: 'cocoa-millet-cookie',
    name: 'Cocoa Millet & Hazelnut Cookies',
    category: 'Cookies',
    price: 400,
    unitLabel: 'Pack of 10',
    description:
      'Wholesome jowar millet cookies with rich Dutch cocoa and roasted hazelnuts—naturally sweetened with monk fruit and zero added sugar.',
    image: '/assets/aistudio/order_cocoamilletcookie_7f1ef39e.jpg',
    dietaryOptions: ['No Added Sugar', 'Eggless', 'Jowar Millet'],
    customizableInscription: false,
    leadTime: '24 hrs notice',
  },
  {
    id: 'lotus-biscoff-cookie',
    name: 'Lotus Biscoff Stuffed Cookie',
    category: 'Cookies',
    price: 540,
    unitLabel: 'Box of 6',
    description:
      'Soft-baked caramelized brown sugar cookies oozing with Lotus Biscoff cookie butter and crowned with a crisp Biscoff biscuit.',
    image: '/assets/aistudio/order_lotusbiscoffcookie_63394beb.webp',
    dietaryOptions: ['100% Eggless', 'Classic'],
    customizableInscription: false,
    leadTime: '24 hrs notice',
  },
  {
    id: 'white-truffle-cookie',
    name: 'White Truffle & Dark Chocolate Cookie',
    category: 'Cookies',
    price: 580,
    unitLabel: 'Box of 6',
    description:
      'Rich cocoa-kissed brown butter dough studded with creamy white truffle chocolate chunks, dark couverture, and Maldon sea salt.',
    image: '/assets/aistudio/order_whitetrufflechocolatecookie_7c68f2b1.webp',
    dietaryOptions: ['100% Eggless', 'Classic'],
    customizableInscription: false,
    leadTime: '24 hrs notice',
  },
  {
    id: 'chocolate-chunk-cookies',
    name: 'Flaky Sea Salt Chocolate Chunk Cookies',
    category: 'Cookies',
    price: 480,
    unitLabel: 'Box of 6',
    description:
      'Our signature golden-edged bakery cookies loaded with hand-chopped 54% dark chocolate shards and crisp sea salt flakes.',
    image: '/assets/aistudio/order_chocolatechunkcookie_5880f8e4.jpg',
    dietaryOptions: ['100% Eggless', 'Classic'],
    customizableInscription: false,
    leadTime: '24 hrs notice',
  },
  {
    id: 'pineapple-coconut-cake',
    name: 'Pineapple Coconut Celebration Cake',
    category: 'Celebration Cakes',
    price: 1550,
    unitLabel: '750g Celebration Cake',
    description:
      'Light sponge frosted in tangy cream cheese, rolled in toasted desiccated coconut, and crowned with house-dehydrated pineapple blooms.',
    image: '/assets/aistudio/order_pineapplecake_1111e85f.jpg',
    dietaryOptions: ['100% Eggless', 'Classic'],
    customizableInscription: true,
    leadTime: '48 hrs notice',
  },
  {
    id: 'diwali-classic-hamper',
    name: 'Table 33 Festive Classic Hamper',
    category: 'Festive Hampers',
    price: 1250,
    unitLabel: 'Keepsake Gift Box',
    description:
      '5 assorted signature cookies, jar of Podi Masala Nuts, custom Table 33 matchbox, festive greeting card, and red tealight candles.',
    image: '/assets/aistudio/diwaliclassichamper_04d25791.jpg',
    secondaryImage: '/assets/aistudio/diwalicookiebox_7b6cf852.jpg',
    dietaryOptions: ['100% Eggless', 'Jain Nuts Option'],
    customizableInscription: true,
    leadTime: '48 hrs notice',
  },
  {
    id: 'diwali-cookie-box-tin',
    name: 'Table 33 Red Keepsake Cookie Box',
    category: 'Festive Hampers',
    price: 750,
    unitLabel: '6 Assorted Cookies + Card',
    description:
      'Our bright red Table 33 signature tin filled with 6 assorted dark-chocolate chunk & brown butter cookies plus a festive greeting card.',
    image: '/assets/aistudio/diwalicookiebox_7b6cf852.jpg',
    dietaryOptions: ['100% Eggless', 'Classic'],
    customizableInscription: true,
    leadTime: '24 hrs notice',
  },
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: 'gal-1',
    title: 'A Little Fizz to Begin',
    caption: 'Pouring sparkling citrus over blood-orange slices as guests arrive at Table 33.',
    category: 'Reels & Motion',
    type: 'video',
    src: '/assets/aistudio/aestheticvd3_8ef23a34.mp4',
    dateLabel: 'Supper Reel',
    span: 'tall',
  },
  {
    id: 'gal-2',
    title: 'The Table Was Set',
    caption: 'Fresh white lilies, placecards for every guest, and Podi Corn Ribs with Pineapple Spritz.',
    category: 'The Table',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff4_72188d16.webp',
    dateLabel: 'Menu 01',
    span: 'square',
  },
  {
    id: 'gal-3',
    title: 'Plating the Bánh Mì',
    caption: 'Chef Utkarsh layering jamun butter, pickled carrots, onions, and umami mushrooms in the kitchen.',
    category: 'Plating & Prep',
    type: 'video',
    src: '/assets/aistudio/aestheticvd_a6397e3a.mp4',
    dateLabel: 'Behind the Pass',
    span: 'tall',
  },
  {
    id: 'gal-4',
    title: 'Inspired by the Monsoon',
    caption: 'Finished Bánh Mì plates layered with mint, pickled onions, and crisp carrots.',
    category: 'Plating & Prep',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff3_a1a11868.webp',
    dateLabel: 'Menu 01',
    span: 'square',
  },
  {
    id: 'gal-5',
    title: 'Whipping the Yogurt Base',
    caption: 'Swirling cooling curry-leaf yogurt onto stoneware plates right before service.',
    category: 'Reels & Motion',
    type: 'video',
    src: '/assets/aistudio/aestheticvd2_1f9fc102.mp4',
    dateLabel: 'Kitchen Prep',
    span: 'square',
  },
  {
    id: 'gal-6',
    title: 'Jamun Butter & Brioche Prep',
    caption: 'Piping vivid purple jamun butter and spiced mustard across freshly toasted buns.',
    category: 'Plating & Prep',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff9_a5a54592.webp',
    dateLabel: 'Monsoon Prep',
    span: 'square',
  },
  {
    id: 'gal-7',
    title: 'Ended on the Sweetest Note',
    caption: 'Six plates of caramelized Mango Basque cheesecake lined up on marble.',
    category: 'Desserts',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff7_6403e198.jpg',
    dateLabel: 'Menu 01',
    span: 'square',
  },
  {
    id: 'gal-8',
    title: 'Stay for Dessert',
    caption: 'Brown butter cake crowned with whipped cream cheese, caramel drizzle, and walnuts.',
    category: 'Desserts',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff5_24f94d1e.webp',
    dateLabel: 'Menu 02',
    span: 'square',
  },
  {
    id: 'gal-9',
    title: 'Bringing Heat to the Table',
    caption: 'Six plates of charred corn ribs with lime wedges and whipped sour cream ready to go out.',
    category: 'Plating & Prep',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff6_bab2b68e.webp',
    dateLabel: 'Menu 02',
    span: 'square',
  },
  {
    id: 'gal-10',
    title: 'Candlelit Spritz Glasses',
    caption: 'Quiet table shadows before the first knock at the door in Civil Lines.',
    category: 'The Table',
    type: 'image',
    src: '/assets/aistudio/aestheticstuff8_8d5084ec.webp',
    dateLabel: 'Evening Prep',
    span: 'square',
  },
  {
    id: 'gal-11',
    title: 'Marigolds & Custom Matchboxes',
    caption: 'Hand-illustrated Table 33 Diwali matchboxes resting against golden genda phool.',
    category: 'The Table',
    type: 'image',
    src: '/assets/aistudio/diwaliaesthetic_af121483.jpg',
    dateLabel: 'Diwali Supper',
    span: 'square',
  },
  {
    id: 'gal-12',
    title: 'Bruleed Banana Celebration Cake',
    caption: 'Chocolate ganache, caramel, flaky sea salt, and edible gold leaf on brown butter sponge.',
    category: 'Desserts',
    type: 'image',
    src: '/assets/aistudio/randomcake_22508c0f.jpg',
    dateLabel: 'Custom Order',
    span: 'square',
  },
];

export const DIETARY_PREFERENCES = [
  'Vegetarian',
  'Jain (No Onion/Garlic)',
  '100% Eggless',
  'Vegan',
  'Nut-Free',
  'Gluten-Sensitive',
  'Mild Spice',
];

export const ARRIVAL_WINDOWS = [
  '12:50 PM – 1:10 PM (Lunch)',
  '1:10 PM – 1:25 PM (Lunch)',
  '7:15 PM – 7:30 PM (Early Aperitif)',
  '7:30 PM – 7:45 PM (Main Seating)',
  '7:45 PM – 8:00 PM (Late Arrival)',
];
