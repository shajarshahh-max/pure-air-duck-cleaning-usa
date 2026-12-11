export type ServiceId =
  | 'air-duct-cleaning'
  | 'dryer-vent-cleaning'
  | 'chimney-cleaning'
  | 'hvac-cleaning';

export type QuoteServiceId = ServiceId | 'custom-multi-service';

export interface ServiceOffering {
  id: ServiceId;
  route: string;
  number: string;
  name: string;
  priceUsd: number;
  priceDisplay: string;
  tagline: string;
  shortDescription: string;
  detailedIntro: string;
  whyItMattersTitle: string;
  whyItMattersPoints: string[];
  mayIncludeTitle: string;
  mayIncludePoints: string[];
  whyNeededTitle: string;
  whyNeededPoints: string[];
  processTitle: string;
  includedSteps: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  idealFor: string;
  relevantFaqIds: string[];
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryPair {
  id: string;
  serviceCategory: string;
  title: string;
  demonstrationNote: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export type GalleryFilterCategory =
  | 'All'
  | 'Air Duct Cleaning'
  | 'Dryer Vent Cleaning'
  | 'Chimney Cleaning'
  | 'HVAC Cleaning'
  | 'Before & After';

export interface GalleryPhotoItem {
  id: string;
  category: Exclude<GalleryFilterCategory, 'All' | 'Before & After'>;
  title: string;
  caption: string;
  demonstrationLabel: string;
  image: string;
  alt: string;
}

export type FaqCategoryName =
  | 'Air Duct Cleaning'
  | 'Dryer Vent Cleaning'
  | 'Chimney Cleaning'
  | 'HVAC Cleaning'
  | 'Pricing'
  | 'Booking'
  | 'General Questions';

export interface FaqItem {
  id: string;
  category: FaqCategoryName;
  question: string;
  answer: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  reviewText: string;
  title?: string;
}

export const BRAND = {
  name: 'PURE | AIR DUCT CLEANING USA',
  shortName: 'PURE Air Duct Cleaning USA',
  tagline: 'Breathe Cleaner. Live Better!',
  heroSubheading: 'Professional Air Duct, HVAC, Dryer Vent & Chimney Cleaning Services.',
  instagramUrl: 'https://www.instagram.com/pureairductcleaning_usa/',
  instagramHandle: '@pureairductcleaning_usa',
  logoPath: '/logo.png',
};

export const HERO_IMAGE = '/src/assets/images/hero_hvac_air_1797005054898.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_hvac_service_1797005055745.jpg';

export const SERVICES_CATALOG: ServiceOffering[] = [
  {
    id: 'air-duct-cleaning',
    route: '/services/air-duct-cleaning',
    number: '01',
    name: 'Air Duct Cleaning',
    priceUsd: 249,
    priceDisplay: '$249',
    tagline: 'Supply, Return & Ventilation Pathways',
    shortDescription:
      'Thorough professional air duct cleaning and residential ventilation system cleaning to clear accumulated dust, debris, and allergens from indoor ductwork.',
    detailedIntro:
      'Over months and years of heating and cooling cycles, supply and return ductwork collects household dust, pet dander, pollen, and post-renovation particles. Our Air Duct Cleaning service clears accessible supply lines, return trunks, and room vent registers to help support cleaner indoor air circulation.',
    whyItMattersTitle: 'Service Benefits',
    whyItMattersPoints: [
      'Removes settled dust, lint, and airborne debris from accessible indoor ductwork',
      'Helps reduce visible dust recirculation onto living room and bedroom surfaces',
      'Clears supply vents, return grilles, and visible ventilation boots',
      'Supports cleaner airflow pathways across residential and commercial properties',
    ],
    mayIncludeTitle: 'What the Service May Include',
    mayIncludePoints: [
      'Visual walk-through of accessible supply ducts, return grilles, and main trunks',
      'Protective floor coverings around vent work areas before tools are brought inside',
      'Rotary brush agitation paired with negative-air HEPA vacuum extraction',
      'Vent register removal, surface washing, and neat re-installation',
    ],
    whyNeededTitle: 'Why Customers May Need Air Duct Cleaning',
    whyNeededPoints: [
      'Moving into a previously occupied home with unknown duct maintenance history',
      'Completing interior remodeling, drywall sanding, or flooring renovations',
      'Heavy pet dander buildup or noticeable dust accumulating around ceiling and wall registers',
      'Routine periodic upkeep of residential or light commercial ventilation pathways',
    ],
    processTitle: 'Cleaning Process',
    includedSteps: [
      'Pre-service walk-through and visual check of accessible supply and return lines',
      'Floor and furnishing protection around vent registers and work zones',
      'Rotary agitation and high-powered negative-air HEPA vacuum extraction',
      'Vent grille removal, washing, and balanced re-installation',
    ],
    highlights: [
      'Accessible supply & return ductwork',
      'HEPA negative-air debris extraction',
      'Vent register & grille cleaning',
    ],
    image: '/src/assets/images/after_air_duct_1797005055409.jpg',
    imageAlt: 'Clean galvanized metal supply air duct interior after professional air duct cleaning',
    idealFor: 'Single-family homes, townhomes, recent home buyers, and post-remodel properties.',
    relevantFaqIds: [
      'faq-what-is-air-duct',
      'faq-why-important',
      'faq-air-duct-cost',
      'faq-air-duct-included',
    ],
  },
  {
    id: 'dryer-vent-cleaning',
    route: '/services/dryer-vent-cleaning',
    number: '02',
    name: 'Dryer Vent Cleaning',
    priceUsd: 199,
    priceDisplay: '$199',
    tagline: 'Lint Removal & Exhaust Maintenance',
    shortDescription:
      'Dedicated dryer vent cleaning, deep lint removal, and ongoing dryer vent maintenance from your laundry connection through the exterior exhaust cap.',
    detailedIntro:
      'Every laundry cycle pushes fine lint and moisture through your dryer exhaust line. Even when you empty the appliance lint trap regularly, dense lint builds up inside bends, wall transitions, and exterior hoods. Our Dryer Vent Cleaning service clears accessible exhaust pathways carefully.',
    whyItMattersTitle: 'Service Benefits',
    whyItMattersPoints: [
      'Removes compacted lint and debris restricting dryer exhaust airflow',
      'Supports efficient drying performance and shorter routine laundry cycles',
      'Clears accessible exterior damper flaps obstructed by lint or outdoor debris',
      'Provides routine dryer exhaust maintenance for safer household upkeep',
    ],
    mayIncludeTitle: 'What the Service May Include',
    mayIncludePoints: [
      'Check of laundry room transition duct and exterior termination hood',
      'Safe disconnection of accessible dryer transition line prior to brushing',
      'Rotary brush sweeping along accessible exhaust lengths paired with vacuum extraction',
      'Post-cleaning check of unobstructed airflow at the exterior exhaust vent',
    ],
    whyNeededTitle: 'Why Customers May Need Dryer Vent Cleaning',
    whyNeededPoints: [
      'Clothes taking more than one cycle to finish drying completely',
      'Excess heat buildup around the dryer cabinet or inside the laundry closet',
      'Lint collecting around the exterior vent flap or behind the dryer hose',
      'Long, multi-bend, or second-floor dryer vent runs needing periodic clearing',
    ],
    processTitle: 'Cleaning Process',
    includedSteps: [
      'Safe disconnection and inspection of the laundry transition duct',
      'Full-length rotary brush agitation from interior wall outlet to exterior hood',
      'High-velocity lint and debris extraction along the accessible exhaust run',
      'Exterior vent cap clearing and post-service airflow check',
    ],
    highlights: [
      'Transition & exhaust line brushing',
      'Compacted lint & debris removal',
      'Exterior exhaust cap clearing',
    ],
    image: '/src/assets/images/service_dryer_vent_1797005860744.jpg',
    imageAlt: 'Specialist cleaning a residential dryer exhaust vent line in a bright laundry room',
    idealFor: 'Laundry rooms with long exhaust runs, upper-floor washers, and annual home care.',
    relevantFaqIds: ['faq-dryer-cost', 'faq-why-dryer', 'faq-how-to-book', 'faq-submit-request'],
  },
  {
    id: 'chimney-cleaning',
    route: '/services/chimney-cleaning',
    number: '03',
    name: 'Chimney Cleaning',
    priceUsd: 249,
    priceDisplay: '$249',
    tagline: 'Flue Sweeping, Maintenance & Inspection Inquiry',
    shortDescription:
      'Professional chimney cleaning, chimney maintenance, soot and debris removal, and chimney inspection inquiries for residential fireplaces.',
    detailedIntro:
      'Fireplaces and chimney flues accumulate soot, ash, and combustible residue whenever wood or solid fuels are burned. Our Chimney Cleaning service focuses on careful soot and debris removal across accessible flue passages, smoke shelves, and fireplace dampers while keeping your living room clean.',
    whyItMattersTitle: 'Service Benefits',
    whyItMattersPoints: [
      'Removes soot buildup and loose debris from accessible chimney flue walls',
      'Clears fireplace dampers, smoke shelves, and firebox interiors',
      'Supports cleaner hearth drafting prior to seasonal fireplace use',
      'Includes a clear visual overview for seasonal chimney maintenance planning',
    ],
    mayIncludeTitle: 'What the Service May Include',
    mayIncludePoints: [
      'Heavy-duty protective hearth sheeting and dust containment setup around the fireplace',
      'Mechanical flue brushing across accessible flue liner sections',
      'HEPA vacuum extraction of dislodged soot, ash, and firebox debris',
      'Damper opening check and visual condition summary of accessible components',
    ],
    whyNeededTitle: 'Why Customers May Need Chimney Cleaning',
    whyNeededPoints: [
      'Preparing wood-burning fireplaces before autumn and winter burning seasons',
      'Visible soot accumulation, dark residue, or smoke odor coming from the hearth',
      'Purchasing a home with a fireplace whose last sweeping date is unknown',
      'Clearing fallen leaves or light nesting debris blocking accessible damper throats',
    ],
    processTitle: 'Cleaning Process',
    includedSteps: [
      'Protective drop-cloth and dust containment around the fireplace hearth',
      'Mechanical flue sweeping to dislodge soot and accumulated debris',
      'Vacuum extraction across the firebox, damper assembly, and smoke shelf',
      'Visual condition overview and maintenance recommendations',
    ],
    highlights: [
      'Hearth dust containment setup',
      'Accessible flue sweeping & soot removal',
      'Firebox & damper debris vacuuming',
    ],
    image: '/src/assets/images/service_chimney_1797005860445.jpg',
    imageAlt: 'Technician inspecting a clean residential fireplace hearth and damper with a work light',
    idealFor: 'Wood-burning fireplaces, pre-winter hearth preparation, and seasonal chimney upkeep.',
    relevantFaqIds: ['faq-chimney-cost', 'faq-how-to-book', 'faq-pricing-confirmation', 'faq-instagram'],
  },
  {
    id: 'hvac-cleaning',
    route: '/services/hvac-cleaning',
    number: '04',
    name: 'HVAC Cleaning',
    priceUsd: 299,
    priceDisplay: '$299',
    tagline: 'HVAC System & Air Conditioning Ventilation Care',
    shortDescription:
      'Comprehensive HVAC system cleaning, HVAC ventilation cleaning, air conditioning system cleaning, and mechanical maintenance cleaning.',
    detailedIntro:
      'While air ducts carry conditioned air through your walls and ceilings, your central HVAC air handler, blower wheel, and cooling compartments serve as the heart of the system. Our HVAC Cleaning service cleans accessible mechanical chambers and air conditioning ventilation pathways.',
    whyItMattersTitle: 'Service Benefits',
    whyItMattersPoints: [
      'Clears settled dust from accessible blower fan blades and motor housings',
      'Supports clean air conditioning ventilation and accessible plenum pathways',
      'Removes debris from accessible evaporator coil faces and condensate pans',
      'Complements routine heating and cooling equipment upkeep',
    ],
    mayIncludeTitle: 'What the Service May Include',
    mayIncludePoints: [
      'Safe power shutoff and visual assessment of the indoor air handler unit',
      'Brushing and vacuuming of accessible blower housing and fan compartments',
      'Accessible indoor AC plenum and condensate drain pan debris clearing',
      'Cabinet interior wipe-down and neat re-securing of service panels',
    ],
    whyNeededTitle: 'Why Customers May Need HVAC Cleaning',
    whyNeededPoints: [
      'Visible dust coating inside the indoor air handler closet or blower assembly',
      'Musty odors or heavy dust circulating when heating or air conditioning cycles on',
      'Complementary deep cleaning alongside residential Air Duct Cleaning',
      'Routine seasonal upkeep for residential or commercial air handling units',
    ],
    processTitle: 'Cleaning Process',
    includedSteps: [
      'Safe power shutoff and inspection of the indoor air handler cabinet',
      'Blower assembly, fan housing, and motor compartment vacuuming and brushing',
      'Accessible air conditioning ventilation pathway and plenum cleaning',
      'Cabinet interior wipe-down and secure panel re-assembly',
    ],
    highlights: [
      'Blower wheel & air handler cabinet care',
      'Accessible plenum & AC pathway cleaning',
      'System panel wipe-down & re-assembly',
    ],
    image: '/src/assets/images/about_hvac_service_1797005055745.jpg',
    imageAlt: 'HVAC technician inspecting an indoor air handler unit with HEPA filtration equipment',
    idealFor: 'Residential and commercial properties seeking thorough air-handler and AC ventilation care.',
    relevantFaqIds: [
      'faq-what-is-hvac',
      'faq-hvac-cost',
      'faq-residential-commercial',
      'faq-pricing-confirmation',
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Professional Cleaning Services',
    description:
      'Focused specialization across air ducts, dryer vents, chimneys, and HVAC systems using commercial-grade negative-air and rotary brushing tools.',
    detail: 'Dedicated Indoor Air Focus',
  },
  {
    number: '02',
    title: 'Quality Workmanship',
    description:
      'Careful protection of flooring, walls, and furnishings paired with thorough extraction and neat re-installation of every vent grille and access panel.',
    detail: 'Clean Jobsite Discipline',
  },
  {
    number: '03',
    title: 'Customer Satisfaction',
    description:
      'Clear upfront starting prices displayed in USD before booking and straightforward communication from initial inquiry through completed walkthrough.',
    detail: 'Transparent Service Scope',
  },
  {
    number: '04',
    title: 'Reliable Service',
    description:
      'Punctual arrival coordination, structured step-by-step cleaning workflows, and responsive communication through our official Instagram channel.',
    detail: 'Dependable Scheduling',
  },
  {
    number: '05',
    title: 'Residential & Commercial Solutions',
    description:
      'Adaptable service approaches designed for single-family homes, multi-unit properties, offices, and commercial workspaces across the USA.',
    detail: 'Homes & Workplaces',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Choose Your Service',
    description:
      'Review Air Duct Cleaning ($249), Dryer Vent Cleaning ($199), Chimney Cleaning ($249), or HVAC Cleaning ($299) to pick the service that matches your needs.',
  },
  {
    number: '02',
    title: 'Submit Your Booking Request',
    description:
      'Complete our guided multi-step booking form with your contact details, property location, and preferred appointment window—or request a custom quote.',
  },
  {
    number: '03',
    title: 'Confirm Your Appointment',
    description:
      'Our team reviews scope, accessibility, and scheduling availability with you prior to finalizing your appointment slot.',
  },
  {
    number: '04',
    title: 'Receive Your Cleaning Service',
    description:
      'We arrive prepared with protective floor coverings and cleaning equipment, complete your scheduled work, and walk through the results.',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'review-andre-l',
    author: 'Andre L.',
    date: '11/14/2026',
    rating: 4.5,
    reviewText:
      'Our towels used to need a second round in the dryer. First load after the vent cleaning dried in one cycle.',
  },
  {
    id: 'review-geetika-s',
    author: 'Geetika S.',
    date: '2/18/2026',
    rating: 5,
    reviewText:
      'I booked by text on my lunch break. They gave me a price and a time window in the same conversation. Easy enough.',
  },
  {
    id: 'review-michelle-s',
    author: 'Michelle S.',
    date: '2/3/2026',
    rating: 4.5,
    reviewText:
      'I had no idea what the inside of our return duct looked like. The tech took a before and after photo from the same spot so I could actually see the difference.',
  },
  {
    id: 'review-scott-t',
    author: 'Scott T.',
    date: '2/1/2026',
    rating: 4.5,
    reviewText:
      'Really appreciated the heads-up text. It gave me time to put the dogs in the backyard before they knocked.',
  },
  {
    id: 'review-leah-z',
    author: 'Leah Z.',
    date: '1/30/2026',
    rating: 4.5,
    reviewText:
      'We just moved in and had no clue when the ducts were last cleaned. The guy who came out walked me through what he found, and I got the photos to keep.',
  },
  {
    id: 'review-ned-l',
    author: 'Ned L.',
    date: '9/25/2025',
    rating: 4,
    reviewText:
      'Our laundry closet is tiny, so I was worried about them moving the dryer. They got it back in place and checked that the closet door still closed.',
  },
  {
    id: 'review-ab-k',
    author: 'Ab K.',
    date: '9/25/2025',
    rating: 5,
    reviewText:
      'Had the chimney cleaned. What stood out to me was how carefully they covered the rug in front of the fireplace. No soot to vacuum up afterward.',
  },
  {
    id: 'review-wenzhen-l',
    author: 'Wenzhen L.',
    date: '9/25/2025',
    rating: 5,
    reviewText:
      'The crew ran a little late, but they texted me the new arrival time. I appreciated being able to finish my errands.',
  },
  {
    id: 'review-john-d',
    author: 'John D.',
    date: '12/16/2024',
    rating: 4.5,
    reviewText:
      'The total was exactly what they quoted me over text. I’d book with them again for that alone.',
  },
  {
    id: 'review-sumathi-c',
    author: 'Sumathi C.',
    date: '10/6/2024',
    rating: 4.5,
    reviewText:
      'The back bedroom finally gets some air when the AC kicks on. That was the whole reason I called, so I’m happy.',
  },
  {
    id: 'review-gesele-k',
    author: 'Gesele K.',
    date: '2/20/2024',
    rating: 4.5,
    reviewText:
      'I booked the cleaning for my mom. With her okay, the tech sent me the photos afterward so she didn’t have to figure out how to forward them.',
  },
  {
    id: 'review-barry-f',
    author: 'Barry F.',
    date: '2/19/2024',
    rating: 4,
    reviewText:
      'I asked about sanitizing while they were here. The tech explained what it involved, gave me the price, and let me decide. No pressure.',
  },
  {
    id: 'review-tee-b',
    author: 'Tee B.',
    date: '12/16/2023',
    rating: 4.5,
    reviewText:
      'My home office was their first stop because I had a meeting at ten. Small thing, but it made my morning a lot easier.',
  },
  {
    id: 'review-ellen-c',
    author: 'Ellen C.',
    date: '5/8/2021',
    rating: 5,
    reviewText:
      'They did the ducts and dryer vent in one visit. Nice to only have to take one morning off work.',
  },
];

export const GALLERY_ITEMS: GalleryPair[] = [
  {
    id: 'gallery-air-duct',
    serviceCategory: 'Air Duct Cleaning',
    title: 'Main Supply & Return Air Duct',
    demonstrationNote: 'Demonstration Image · Representative Sample Until Actual Field Photos Are Uploaded',
    summary:
      'Drag the slider to compare dusty, debris-laden ductwork against clean galvanized sheet metal after HEPA negative-air extraction.',
    beforeImage: '/src/assets/images/before_air_duct_1797005054435.jpg',
    afterImage: '/src/assets/images/after_air_duct_1797005055409.jpg',
    beforeAlt: 'Demonstration before photo showing dusty interior of an uncleaned air duct',
    afterAlt: 'Demonstration after photo showing spotless clean metal air duct interior',
  },
  {
    id: 'gallery-dryer-vent',
    serviceCategory: 'Dryer Vent Cleaning',
    title: 'Dryer Exhaust Line Lint Removal',
    demonstrationNote: 'Demonstration Image · Representative Sample Until Actual Field Photos Are Uploaded',
    summary:
      'Compare a lint-packed dryer exhaust transition pipe before service with an unobstructed aluminum vent line after rotary sweeping.',
    beforeImage: '/src/assets/images/before_dryer_vent_1797005860641.jpg',
    afterImage: '/src/assets/images/after_dryer_vent_1797005860999.jpg',
    beforeAlt: 'Demonstration before photo showing clogged dryer exhaust vent filled with lint',
    afterAlt: 'Demonstration after photo showing clean unobstructed dryer vent pipe',
  },
  {
    id: 'gallery-chimney',
    serviceCategory: 'Chimney Cleaning',
    title: 'Chimney Flue & Liner Sweeping',
    demonstrationNote: 'Demonstration Image · Representative Sample Until Actual Field Photos Are Uploaded',
    summary:
      'See how mechanical chimney sweeping removes dark soot and residue buildup from interior flue surfaces.',
    beforeImage: '/src/assets/images/before_chimney_flue_1797005861258.jpg',
    afterImage: '/src/assets/images/after_chimney_flue_1797005861878.jpg',
    beforeAlt: 'Demonstration before photo showing soot buildup inside a residential chimney flue',
    afterAlt: 'Demonstration after photo showing swept clean chimney flue liner',
  },
  {
    id: 'gallery-hvac',
    serviceCategory: 'HVAC Cleaning',
    title: 'HVAC Return Grille & Air Pathway',
    demonstrationNote: 'Demonstration Image · Representative Sample Until Actual Field Photos Are Uploaded',
    summary:
      'Inspect how thorough HVAC ventilation cleaning clears heavy trapped dust from intake louvers and return pathways.',
    beforeImage: '/src/assets/images/before_hvac_vent_1797005056271.jpg',
    afterImage: '/src/assets/images/after_hvac_vent_1797005055655.jpg',
    beforeAlt: 'Demonstration before photo showing dust-clogged HVAC return air grille',
    afterAlt: 'Demonstration after photo showing spotless clean white HVAC return grille',
  },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'photo-living-vent',
    category: 'Air Duct Cleaning',
    title: 'Modern Living Room Air Flow & Ceiling Diffuser',
    caption: 'Clean residential interior served by properly maintained supply and return air ducts.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/hero_hvac_air_1797005054898.jpg',
    alt: 'Modern American living room with clean ceiling air conditioning diffuser',
  },
  {
    id: 'photo-duct-after',
    category: 'Air Duct Cleaning',
    title: 'Sanitized Galvanized Supply Trunk Interior',
    caption: 'Spotless metallic trunk wall after rotary brush agitation and HEPA vacuum extraction.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/after_air_duct_1797005055409.jpg',
    alt: 'Clean interior of galvanized metal air duct',
  },
  {
    id: 'photo-duct-before',
    category: 'Air Duct Cleaning',
    title: 'Uncleaned Residential Ductwork Inspection',
    caption: 'Typical dust, lint, and airborne debris buildup inside an unserviced residential air duct.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/before_air_duct_1797005054435.jpg',
    alt: 'Dusty interior of an uncleaned air duct before service',
  },
  {
    id: 'photo-dryer-service',
    category: 'Dryer Vent Cleaning',
    title: 'Rotary Brush Dryer Exhaust Sweeping',
    caption: 'Technician clearing laundry wall transition duct using flexible rotary brush equipment.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/service_dryer_vent_1797005860744.jpg',
    alt: 'Technician cleaning a residential dryer exhaust pipe in laundry room',
  },
  {
    id: 'photo-dryer-before',
    category: 'Dryer Vent Cleaning',
    title: 'Compacted Lint Blockage Inside Dryer Line',
    caption: 'Heavy lint accumulation inside an exhaust run prior to mechanical cleaning.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/before_dryer_vent_1797005860641.jpg',
    alt: 'Clogged dryer exhaust pipe filled with grey laundry lint',
  },
  {
    id: 'photo-dryer-after',
    category: 'Dryer Vent Cleaning',
    title: 'Cleared Aluminum Dryer Vent Pipe',
    caption: 'Smooth, unobstructed exhaust duct interior following complete lint removal.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/after_dryer_vent_1797005860999.jpg',
    alt: 'Spotless aluminum dryer exhaust pipe after lint removal',
  },
  {
    id: 'photo-chimney-service',
    category: 'Chimney Cleaning',
    title: 'Fireplace Hearth & Damper Inspection',
    caption: 'Technician inspecting firebox damper and throat passage with high-lumen work light.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/service_chimney_1797005860445.jpg',
    alt: 'Technician inspecting a residential fireplace damper and chimney',
  },
  {
    id: 'photo-chimney-before',
    category: 'Chimney Cleaning',
    title: 'Soot Accumulation in Chimney Flue',
    caption: 'Dark soot and residue buildup along flue walls before sweeping.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/before_chimney_flue_1797005861258.jpg',
    alt: 'Soot buildup inside a residential chimney flue before sweeping',
  },
  {
    id: 'photo-chimney-after',
    category: 'Chimney Cleaning',
    title: 'Freshly Swept Chimney Liner',
    caption: 'Clean flue liner interior after mechanical soot and debris removal.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/after_chimney_flue_1797005861878.jpg',
    alt: 'Clean residential chimney flue liner after sweeping',
  },
  {
    id: 'photo-hvac-system',
    category: 'HVAC Cleaning',
    title: 'Air Handler & HEPA Negative-Air Setup',
    caption: 'Technician inspecting indoor air handler cabinet alongside negative-air HEPA unit.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/about_hvac_service_1797005055745.jpg',
    alt: 'HVAC technician inspecting residential air handler with HEPA equipment',
  },
  {
    id: 'photo-hvac-before',
    category: 'HVAC Cleaning',
    title: 'Dust-Clogged Return Air Grille',
    caption: 'Trapped dust, pet hair, and lint obstructing an uncleaned return vent register.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/before_hvac_vent_1797005056271.jpg',
    alt: 'Dirty return air grille covered in dust and lint',
  },
  {
    id: 'photo-hvac-after',
    category: 'HVAC Cleaning',
    title: 'Sanitized White Return Air Register',
    caption: 'Freshly washed and re-installed return grille supporting clean indoor air intake.',
    demonstrationLabel: 'Demonstration Photo · Representative Visual',
    image: '/src/assets/images/after_hvac_vent_1797005055655.jpg',
    alt: 'Clean white metal return air vent grille mounted on wall',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-what-is-air-duct',
    category: 'Air Duct Cleaning',
    question: 'What is air duct cleaning?',
    answer:
      'Air duct cleaning is the mechanical removal of accumulated dust, lint, pet dander, pollen, and construction debris from a property’s accessible supply and return ductwork, plenum chambers, and room vent registers using rotary agitation tools and negative-air HEPA vacuum extraction.',
  },
  {
    id: 'faq-why-important',
    category: 'Air Duct Cleaning',
    question: 'Why is air duct cleaning important?',
    answer:
      'Your heating and cooling system circulates air through ductwork multiple times each day. Clearing heavy dust and debris buildup from ducts and vent grilles helps reduce dust recirculation throughout living and working spaces and keeps airflow pathways unobstructed.',
  },
  {
    id: 'faq-air-duct-included',
    category: 'Air Duct Cleaning',
    question: 'What may be included in the Air Duct Cleaning service?',
    answer:
      'Our Air Duct Cleaning service ($249 USD standard starting scope) may include an initial visual walk-through of accessible ductwork, floor and work-area protection, rotary agitation and negative-air extraction of accessible supply and return lines, and removal, washing, and re-installation of vent grilles.',
  },
  {
    id: 'faq-why-dryer',
    category: 'Dryer Vent Cleaning',
    question: 'Why should dryer vents be cleaned?',
    answer:
      'Even when you empty the dryer’s lint screen every load, fine lint escapes into the exhaust pipe behind the appliance. Over time, trapped lint restricts exhaust airflow, can lengthen drying times, and creates unwanted lint buildup inside the vent line.',
  },
  {
    id: 'faq-dryer-included',
    category: 'Dryer Vent Cleaning',
    question: 'What does Dryer Vent Cleaning include?',
    answer:
      'Dryer Vent Cleaning ($199 USD starting price) focuses on disconnecting and brushing accessible transition ducts, rotary sweeping along the accessible exhaust run toward the exterior vent hood, vacuuming dislodged lint, and checking exterior airflow.',
  },
  {
    id: 'faq-chimney-process',
    category: 'Chimney Cleaning',
    question: 'How is Chimney Cleaning kept clean inside the living room?',
    answer:
      'We lay down protective drop cloths and use containment around the fireplace hearth paired with vacuum extraction so soot and ash dislodged from accessible flue walls stay neatly contained.',
  },
  {
    id: 'faq-chimney-when',
    category: 'Chimney Cleaning',
    question: 'When should I schedule Chimney Cleaning?',
    answer:
      'Homeowners commonly schedule chimney sweeping prior to autumn/winter fireplace use, after a season of frequent wood burning, or when moving into a home with an unfamiliar hearth maintenance history.',
  },
  {
    id: 'faq-what-is-hvac',
    category: 'HVAC Cleaning',
    question: 'What is HVAC cleaning?',
    answer:
      'HVAC cleaning focuses on the central indoor mechanical air-handling unit and air conditioning ventilation compartments—including accessible blower wheels, fan housings, plenum interiors, drain pans, and accessible coil surfaces—to remove settled dust and debris.',
  },
  {
    id: 'faq-air-duct-cost',
    category: 'Pricing',
    question: 'How much does Air Duct Cleaning cost?',
    answer:
      'Our listed starting price for Air Duct Cleaning is $249 USD for a standard residential scope. Final scope and pricing are confirmed before any work begins based on your property’s ductwork layout and accessibility.',
  },
  {
    id: 'faq-dryer-cost',
    category: 'Pricing',
    question: 'How much does Dryer Vent Cleaning cost?',
    answer:
      'Our listed starting price for Dryer Vent Cleaning is $199 USD, subject to confirmation of your dryer exhaust route and accessibility prior to starting service.',
  },
  {
    id: 'faq-chimney-cost',
    category: 'Pricing',
    question: 'How much does Chimney Cleaning cost?',
    answer:
      'Our listed starting price for Chimney Cleaning is $249 USD for standard flue sweeping and soot removal, subject to confirmation of fireplace and flue accessibility prior to appointment.',
  },
  {
    id: 'faq-hvac-cost',
    category: 'Pricing',
    question: 'How much does HVAC Cleaning cost?',
    answer:
      'Our listed starting price for HVAC Cleaning is $299 USD, confirmed with you prior to service based on your air handler configuration and unit count.',
  },
  {
    id: 'faq-pricing-confirmation',
    category: 'Pricing',
    question: 'Are final scope and pricing confirmed before the appointment begins?',
    answer:
      'Yes. All listed prices ($249 Air Duct Cleaning, $199 Dryer Vent Cleaning, $249 Chimney Cleaning, and $299 HVAC Cleaning) are presented in USD, and final scope and pricing are always confirmed prior to beginning service.',
  },
  {
    id: 'faq-how-to-book',
    category: 'Booking',
    question: 'How do I book a cleaning service?',
    answer:
      'Select any of our four services to open our guided multi-step booking form, or open the Booking tab on our Contact page. Submitting a request sends us your preferred service, schedule, and property location so we can confirm availability.',
  },
  {
    id: 'faq-submit-request',
    category: 'Booking',
    question: 'Does submitting the online form immediately lock in my appointment?',
    answer:
      'Submitting a booking request sends your scheduling preference for review and does not automatically guarantee an appointment until schedule availability and scope are confirmed.',
  },
  {
    id: 'faq-change-appointment',
    category: 'Booking',
    question: 'How do I change or cancel my booking request?',
    answer:
      'Send a direct message to @pureairductcleaning_usa on our official Instagram page with your name and reference ID to update or reschedule your request.',
  },
  {
    id: 'faq-free-quote',
    category: 'General Questions',
    question: 'How can I request a free quote?',
    answer:
      'Click "Get a Quote" in the header, use the Free Quote Request page, or message us directly on our official Instagram page (@pureairductcleaning_usa) with your property details.',
  },
  {
    id: 'faq-instagram',
    category: 'General Questions',
    question: 'Can I contact PURE | AIR DUCT CLEANING USA on Instagram?',
    answer:
      'Yes. Our official Instagram profile (https://www.instagram.com/pureairductcleaning_usa/) is our primary public contact channel for questions, quick quote inquiries, and appointment updates.',
  },
  {
    id: 'faq-residential-commercial',
    category: 'General Questions',
    question: 'Do you serve both residential and commercial properties?',
    answer:
      'Yes. We offer air duct, dryer vent, chimney, and HVAC cleaning options suited for residential homes as well as offices and commercial buildings.',
  },
];

export const APPOINTMENT_TIME_WINDOWS = [
  'Morning (8:00 AM – 11:00 AM)',
  'Midday (11:00 AM – 2:00 PM)',
  'Afternoon (2:00 PM – 5:00 PM)',
  'Flexible / First Available',
];
