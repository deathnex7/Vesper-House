export type CityId = 'lisbon' | 'mexico-city' | 'austin' | 'tokyo';
export type ExperiencePillar = 'suites' | 'rooftop' | 'bathhouse';

export interface CityProperty {
  id: CityId;
  city: string;
  neighborhood: string;
  address: string;
  timezone: string;
  headline: string;
  pillars: Record<
    ExperiencePillar,
    {
      title: string;
      hours: string;
      summary: string;
      highlight: string;
    }
  >;
  walkSpots: { name: string; distance: string; note: string }[];
  vinylSchedule: { day: string; time: string; selector: string; genre: string }[];
}

export interface SuiteOption {
  id: string;
  cityId: CityId;
  name: string;
  category: 'Suite' | 'Dining' | 'Bathhouse';
  sqft: number;
  bedOrCapacity: string;
  floor: string;
  rateUsd: number;
  unitLabel: 'night' | 'seat' | 'pass';
  acousticRating: string;
  highlights: string[];
  diagramType: 'corner-loft' | 'terrace-king' | 'rooftop-table' | 'thermal-circuit';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CITIES: CityProperty[] = [
  {
    id: 'lisbon',
    city: 'Lisbon',
    neighborhood: 'Príncipe Real',
    address: 'Rua Dom Pedro V, 84',
    timezone: 'WET (UTC+0)',
    headline: '19th-century azulejo townhouse above botanical gardens with an open-fire roof bar.',
    pillars: {
      suites: {
        title: 'Walnut Timber & Limestone Lofts',
        hours: 'Check-in 15:00 · Late Checkout 13:00',
        summary:
          '38 suites with tall shuttered Juliet balconies, custom Portuguese cork acoustic paneling, and Rotary mixer turntables.',
        highlight: '380–690 sq ft · Private vinyl crate in every room',
      },
      rooftop: {
        title: 'Miradouro Hearth & Vermouth Terrace',
        hours: 'Dinner 18:00–23:30 · Roof Bar until 01:30',
        summary:
          'Wood-fired Atlantic seafood, amber-skin regional wines, and panoramic Tagus river views framed by terracotta colonnades.',
        highlight: 'Chef counter tasting or sunset terrace seating',
      },
      bathhouse: {
        title: 'Vaulted Cistern Thermal Circuit',
        hours: '07:00–22:00 Daily (Guest Priority)',
        summary:
          'Subterranean limestone plunge pools, cedar dry sauna, and crushed rosemary steam chamber beneath original masonry arches.',
        highlight: '90-minute twilight thermal sessions',
      },
    },
    walkSpots: [
      { name: 'Jardim Botânico Gate', distance: '3 min walk', note: 'Subtropical canopy & quiet benches' },
      { name: 'Carpintarias de São Lázaro', distance: '8 min walk', note: 'Independent design & print exhibitions' },
      { name: 'Miradouro de São Pedro', distance: '5 min walk', note: 'Dawn coffee overlooking Alfama' },
    ],
    vinylSchedule: [
      { day: 'Thu', time: '20:30–00:30', selector: 'Inês Ferreira', genre: '70s MPB, Balearic & Dub' },
      { day: 'Fri', time: '21:00–01:30', selector: 'Tomás Braga', genre: 'Lisbon Jazz & Ambient Synth' },
      { day: 'Sat', time: '21:00–02:00', selector: 'Maren Sol', genre: 'Deep Soul & Japanese Fusion' },
    ],
  },
  {
    id: 'mexico-city',
    city: 'Mexico City',
    neighborhood: 'Roma Norte',
    address: 'Calle Colima 218',
    timezone: 'CST (UTC-6)',
    headline: 'Art Deco volcanic stone residence with agave rooftop listening deck and courtyard baths.',
    pillars: {
      suites: {
        title: 'Terrazzo & Oaxacan Wool Studios',
        hours: 'Check-in 15:00 · Checkout 12:00',
        summary:
          '44 sunlit corner rooms built with hand-poured warm terrazzo, woven cedar headboards, and double-glazed street calm.',
        highlight: '420–740 sq ft · Custom brass espresso bar',
      },
      rooftop: {
        title: 'Azotea Brasa & Mezcaleria',
        hours: '17:30–01:00 Daily',
        summary:
          'Heirloom masa tostadas, smoked sea bass, and small-batch artisanal distillates under jacaranda canopies.',
        highlight: 'Live horn-speaker vinyl sets Thursday–Sunday',
      },
      bathhouse: {
        title: 'Temazcal & Salt Mist Courtyard',
        hours: '08:00–21:30 Daily',
        summary:
          'Open-air volcanic basalt soaking trough paired with herbal steam rituals and cold magnesium rain showers.',
        highlight: 'Guided evening botanical steam',
      },
    },
    walkSpots: [
      { name: 'Plaza Río de Janeiro', distance: '4 min walk', note: 'Morning bakery runs under palm trees' },
      { name: 'Casa Lamm Courtyard', distance: '6 min walk', note: 'Bookstore & sculptural patio' },
      { name: 'Mercado Medellín', distance: '9 min walk', note: 'Tropical fruit & roasted cacao stalls' },
    ],
    vinylSchedule: [
      { day: 'Thu', time: '20:00–00:00', selector: 'Diego Ruelas', genre: 'Cumbia Rebajada & Psych Rock' },
      { day: 'Fri', time: '21:00–01:30', selector: 'Valeria Cruz', genre: 'Cosmic Disco & Latin Boogie' },
      { day: 'Sat', time: '21:30–02:00', selector: 'Kiko Navarro', genre: 'Soulful House & Afro-Jazz' },
    ],
  },
  {
    id: 'austin',
    city: 'Austin',
    neighborhood: 'South Congress',
    address: '1412 S Congress Ave',
    timezone: 'CST (UTC-6)',
    headline: 'Warm limestone and smoked oak hideaway built around a sunken lap pool and hi-fi room.',
    pillars: {
      suites: {
        title: 'Pecan Millwork & Terrace Suites',
        hours: 'Check-in 15:00 · Checkout 12:00',
        summary:
          '52 rooms dressed in Texas limestone, saddle-stitched leather seating, and shaded wrap-around balconies.',
        highlight: '410–820 sq ft · Analog cassette & LP deck',
      },
      rooftop: {
        title: 'Highland Ember Roof & Mezcal Deck',
        hours: '16:00–00:00 Daily',
        summary:
          'Post-oak grilled Gulf snapper, charred seasonal greens, and skyline views at golden hour.',
        highlight: 'Poolside oyster & bitter aperitivo hour',
      },
      bathhouse: {
        title: 'Limestone Cold Plunge & Cedar Sauna',
        hours: '06:30–22:00 Daily',
        summary:
          'Indoor-outdoor contrast suite with 42°F cold plunges, barrel-vaulted cedar saunas, and quiet herbal tea parlor.',
        highlight: 'Complimentary morning contrast circuit for guests',
      },
    },
    walkSpots: [
      { name: 'Lady Bird Lake Trail', distance: '6 min walk', note: 'Shaded lakeside running loop' },
      { name: 'Waterloo Records Annex', distance: '10 min walk', note: 'Curated Texas pressings & bins' },
      { name: 'Barton Springs Pool', distance: '12 min bike', note: '68°F spring-fed limestone basin' },
    ],
    vinylSchedule: [
      { day: 'Thu', time: '19:30–23:30', selector: 'Clara Vance', genre: 'Cosmic Country & Pedal Steel' },
      { day: 'Fri', time: '20:30–01:00', selector: 'Marcus Bell', genre: 'Texas Blues & Analog Soul' },
      { day: 'Sat', time: '21:00–01:30', selector: 'Sora Takahashi', genre: 'City Pop & Modern Jazz' },
    ],
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    neighborhood: 'Tomigaya',
    address: '1-18-4 Tomigaya, Shibuya-ku',
    timezone: 'JST (UTC+9)',
    headline: 'Tactile concrete and hinoki sanctuary steps from Yoyogi Park with a 4000-LP kissa.',
    pillars: {
      suites: {
        title: 'Cedar Screen & Tatami Hybrid Rooms',
        hours: 'Check-in 15:00 · Checkout 12:00',
        summary:
          '32 whisper-quiet acoustic suites featuring low walnut platform beds, shoji light diffusers, and deep soaking tubs.',
        highlight: '340–610 sq ft · Custom Altec-inspired monitors',
      },
      rooftop: {
        title: 'Kissa Terrace & Charcoal Yakitori',
        hours: '17:30–23:30 Tue–Sun',
        summary:
          'Binchotan skewers, rare sake flights, and late-night yuzu highballs looking over Yoyogi treetops.',
        highlight: '14-seat cedar binchotan counter',
      },
      bathhouse: {
        title: 'Shibuya Deep Mineral Sento',
        hours: '06:00–23:00 Daily',
        summary:
          'Black-slate hot mineral bath, cypress steam room, and cold cedar bucket plunge inspired by classic Tokyo sento.',
        highlight: 'Quiet midnight soak hours for hotel guests',
      },
    },
    walkSpots: [
      { name: 'Yoyogi Park West Gate', distance: '4 min walk', note: 'Dawn forest paths & coffee kiosks' },
      { name: 'Tomigaya Kissa Corridor', distance: '2 min walk', note: 'Pour-over bars & bakeries' },
      { name: 'Shoto Museum of Art', distance: '7 min walk', note: 'Brutalist neighborhood gallery' },
    ],
    vinylSchedule: [
      { day: 'Thu', time: '20:00–00:00', selector: 'Kenji Mori', genre: '70s Tokyo Jazz Kissa Pressings' },
      { day: 'Fri', time: '20:30–01:00', selector: 'Aoi Sato', genre: 'Environmental Ambient & Dub' },
      { day: 'Sat', time: '21:00–01:30', selector: 'Ryo Tanaka', genre: 'Boogie, Synth Pop & Soul' },
    ],
  },
];

export const CATALOG_ITEMS: SuiteOption[] = [
  {
    id: 'lisbon-corner-loft',
    cityId: 'lisbon',
    name: 'Príncipe Corner Vinyl Loft',
    category: 'Suite',
    sqft: 540,
    bedOrCapacity: 'King Bed · Lounge Sofa',
    floor: 'Floors 3–5 · Garden Aspect',
    rateUsd: 460,
    unitLabel: 'night',
    acousticRating: 'STC 58 Soundproofed',
    highlights: ['Rotary mixer & dual speakers', 'Shuttered limestone balcony', 'Rain & hand shower'],
    diagramType: 'corner-loft',
  },
  {
    id: 'lisbon-terrace-king',
    cityId: 'lisbon',
    name: 'Tagus Terrace Suite',
    category: 'Suite',
    sqft: 690,
    bedOrCapacity: 'King Bed · Private Terrace',
    floor: 'Floor 6 · River Panorama',
    rateUsd: 640,
    unitLabel: 'night',
    acousticRating: 'STC 60 Soundproofed',
    highlights: ['Private heated terracotta deck', 'Curated 40-LP crate', 'Freestanding soaking tub'],
    diagramType: 'terrace-king',
  },
  {
    id: 'mexico-terrazzo-suite',
    cityId: 'mexico-city',
    name: 'Colima Terrazzo Corner Suite',
    category: 'Suite',
    sqft: 580,
    bedOrCapacity: 'King Bed · Dining Nook',
    floor: 'Floors 2–4 · Jacaranda Canopy',
    rateUsd: 490,
    unitLabel: 'night',
    acousticRating: 'STC 58 Soundproofed',
    highlights: ['Hand-poured pink & ochre terrazzo', 'Brass espresso station', 'Deep soaking shower'],
    diagramType: 'corner-loft',
  },
  {
    id: 'austin-pecan-terrace',
    cityId: 'austin',
    name: 'Congress Terrace King Suite',
    category: 'Suite',
    sqft: 620,
    bedOrCapacity: 'King Bed · Wrap Balcony',
    floor: 'Floors 3–5 · Skyline View',
    rateUsd: 440,
    unitLabel: 'night',
    acousticRating: 'STC 57 Soundproofed',
    highlights: ['Smoked oak wet bar', 'Reel-to-reel listening corner', 'Shaded limestone balcony'],
    diagramType: 'terrace-king',
  },
  {
    id: 'tokyo-hinoki-studio',
    cityId: 'tokyo',
    name: 'Tomigaya Hinoki Studio',
    category: 'Suite',
    sqft: 460,
    bedOrCapacity: 'Queen Platform · Tatami Daybed',
    floor: 'Floors 4–7 · Park Canopy',
    rateUsd: 520,
    unitLabel: 'night',
    acousticRating: 'STC 62 Soundproofed',
    highlights: ['Deep hinoki soaking tub', 'Altec-tuned acoustic monitors', 'Washi screen lighting'],
    diagramType: 'corner-loft',
  },
  {
    id: 'rooftop-chefs-table',
    cityId: 'lisbon',
    name: 'Rooftop Hearth Tasting Table',
    category: 'Dining',
    sqft: 180,
    bedOrCapacity: '2 Guests · Chef Counter',
    floor: 'Rooftop Level · Open Fire',
    rateUsd: 135,
    unitLabel: 'seat',
    acousticRating: 'Live Vinyl 20:30',
    highlights: ['Five-course hearth seafood menu', 'Amber wine pairing option', 'Priority sunset seating'],
    diagramType: 'rooftop-table',
  },
  {
    id: 'twilight-bathhouse-pass',
    cityId: 'lisbon',
    name: 'Twilight Bathhouse & Sound Circuit',
    category: 'Bathhouse',
    sqft: 320,
    bedOrCapacity: '1 Guest · 90 Min Session',
    floor: 'Lower Vault · Thermal Wing',
    rateUsd: 85,
    unitLabel: 'pass',
    acousticRating: 'Silent Thermal Zone',
    highlights: ['Hot limestone & cold plunge', 'Cedar sauna & herbal steam', 'Post-soak oolong service'],
    diagramType: 'thermal-circuit',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'vinyl-lounge',
    question: 'Do hotel guests receive priority seating in the Vinyl Lounge and Rooftop Bar?',
    answer:
      'Yes. In-house guests hold guaranteed walk-in entry to the listening lounge until 23:00 and priority terrace seating when added to your Stay Bag before arrival.',
  },
  {
    id: 'bathhouse-hours',
    question: 'Is the thermal bathhouse reserved strictly for adults or hotel guests?',
    answer:
      'Morning hours (07:00–11:00) and late-night hours (20:30–22:00) are reserved exclusively for overnight guests. Afternoon circuits accept limited neighborhood passes.',
  },
  {
    id: 'acoustic-isolation',
    question: 'How quiet are rooms located above the listening room and rooftop dining?',
    answer:
      'All guest floors sit above a floating acoustic concrete slab rated STC 58–62, isolating low-frequency vinyl playback so suites remain library-quiet overnight.',
  },
  {
    id: 'demo-disclaimer',
    question: 'Does submitting the Stay Bag charge a card or hold a live reservation?',
    answer:
      'No. Vesper House is an independent hospitality design concept. Your Stay Bag is saved locally in your browser (vesper_house_v1) for demonstration only.',
  },
];
