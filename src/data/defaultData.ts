import {
  CategoryInfo,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '../types';

export const INITIAL_CATEGORIES: CategoryInfo[] = [
  {
    id: 'cat-1',
    name: 'Brand Identity',
    slug: 'brand-identity',
    description: 'Comprehensive brand systems, logomarks, typography rules & visual guidelines.',
    active: true,
    order: 1,
  },
  {
    id: 'cat-2',
    name: 'Social Media Design',
    slug: 'social-media-design',
    description: 'High-converting Instagram carousels, ad creatives, launch templates & stories.',
    active: true,
    order: 2,
  },
  {
    id: 'cat-3',
    name: 'Advertising & Marketing',
    slug: 'advertising-marketing',
    description: 'Digital display campaigns, billboard collateral, pitch decks & conversion graphics.',
    active: true,
    order: 3,
  },
  {
    id: 'cat-4',
    name: 'Packaging Design',
    slug: 'packaging-design',
    description: 'Bespoke product packaging, luxury label dielines, boxes & unboxing experiences.',
    active: true,
    order: 4,
  },
  {
    id: 'cat-5',
    name: 'Print Design',
    slug: 'print-design',
    description: 'Editorial monographs, corporate reports, luxury restaurant menus & lookbooks.',
    active: true,
    order: 5,
  },
  {
    id: 'cat-6',
    name: 'YouTube & Content',
    slug: 'youtube-content',
    description: 'High-CTR YouTube thumbnails, channel rebrands, video title cards & broadcast assets.',
    active: true,
    order: 6,
  },
  {
    id: 'cat-7',
    name: 'Web Graphics',
    slug: 'web-graphics',
    description: 'Bespoke hero illustrations, visual design assets, icon sets & interactive UI artwork.',
    active: true,
    order: 7,
  },
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Brand Identity Systems',
    categoryRef: 'Brand Identity',
    iconName: 'Sparkles',
    description:
      'Complete visual identity systems crafted for ambitious startups and global enterprises. From primary logomarks and responsive marks to custom typography rules, cohesive color architectures, and comprehensive brand guideline manuals.',
    deliverables: [
      'Primary & Secondary Logomarks',
      'Typography Hierarchy & Color Architecture',
      'Comprehensive Brand Guideline Manual (PDF)',
      'Vector Master Files (.AI, .SVG, .EPS)',
      'Stationery & Digital Assets Suite',
    ],
  },
  {
    id: 'srv-2',
    title: 'Social Media & Performance Creative',
    categoryRef: 'Social Media Design',
    iconName: 'LayoutGrid',
    description:
      'Stop-the-scroll social media design systems engineered for international reach. High-retention carousels, campaign templates, story narratives, and conversion-optimized ad creatives tailored for Instagram, LinkedIn, and Meta Ads.',
    deliverables: [
      'High-Conversion Ad Creative Sets',
      'Educational & Storytelling Carousel Systems',
      'Custom Figma / Canva Editable Templates',
      'Platform-Optimized Formats (1:1, 4:5, 9:16)',
      'Consistent Feed Aesthetic Strategy',
    ],
  },
  {
    id: 'srv-3',
    title: 'Advertising & Marketing Collateral',
    categoryRef: 'Advertising & Marketing',
    iconName: 'Megaphone',
    description:
      'High-impact commercial campaign design spanning digital display banners, outdoor billboard visual concepts, trade show graphics, investor pitch decks, and performance marketing collateral.',
    deliverables: [
      'Large-Format Billboard & OOH Artwork',
      'Multi-Size Digital Display Banner Suites',
      'Executive Investor & Pitch Decks',
      'Promotional Roll-Up Banners & Booth Graphics',
      'Print & Web Ready Production Files',
    ],
  },
  {
    id: 'srv-4',
    title: 'Luxury Packaging & Label Design',
    categoryRef: 'Packaging Design',
    iconName: 'Box',
    description:
      'Tactile, shelf-commanding packaging design crafted with structural precision. Custom dielines, premium foil and emboss specifications, container labels, and photorealistic 3D presentation renders.',
    deliverables: [
      'Print-Ready Die-Cut Structural Dielines',
      'Foil Stamping, Emboss & Spot UV Finishes',
      'Regulatory & Barcode Placement Optimization',
      'Photorealistic 3D Mockup Visualizations',
      'Material & Paper Stock Guidance',
    ],
  },
  {
    id: 'srv-5',
    title: 'Editorial & Print Layout Design',
    categoryRef: 'Print Design',
    iconName: 'FileText',
    description:
      'Refined editorial and publication design with master-level typography hierarchy. Annual reports, coffee table monographs, corporate brochures, event programs, and luxury hospitality menus.',
    deliverables: [
      'Multi-Page Editorial Layout & Grid System',
      'Pre-Press CMYK + Pantone Color Profiles',
      'Custom Infographics & Data Visualizations',
      'Digital Interactive Flipbook / Accessible PDF',
      'Printer Consultation & Proof Reviewing',
    ],
  },
  {
    id: 'srv-6',
    title: 'YouTube & Creator Brand Identity',
    categoryRef: 'YouTube & Content',
    iconName: 'PlaySquare',
    description:
      'High-CTR thumbnail design and comprehensive visual branding for international content creators, tech channels, podcasts, and media networks that command high engagement and algorithmic traction.',
    deliverables: [
      'High-CTR Thumbnail System & A/B Variations',
      'Channel Banner Art & Watermark Badges',
      'Video End-Screens & Lower Thirds Design',
      'Podcast Cover Artwork (Apple / Spotify Spec)',
      'Visual Identity Guidelines for Editors',
    ],
  },
  {
    id: 'srv-7',
    title: 'Web Graphics & Digital Visual Assets',
    categoryRef: 'Web Graphics',
    iconName: 'Globe',
    description:
      'Bespoke digital artwork and visual components designed to elevate modern web platforms. Custom hero compositions, isometric feature illustrations, UI icon sets, and vector graphic systems.',
    deliverables: [
      'SaaS / E-Commerce Hero Compositions',
      'Custom Vector Icon & Illustration Suites',
      'Feature Spotlight & Bento Grid Visuals',
      'SVG / WebP Optimized Asset Exports',
      'Figma Component Library Integration',
    ],
  },
];

export const INITIAL_PROJECTS: Project[] = [
  // 1. BRAND IDENTITY (5 projects)
  {
    id: 'proj-1',
    title: 'AURA Botanicals — Luxury Skincare Identity',
    category: 'Brand Identity',
    industry: 'Skincare & Cosmetics',
    shortDescription: 'Monolithic organic branding and typographic identity system for a Scandinavian bio-cosmetics brand.',
    fullDescription: 'A comprehensive brand identity crafted for AURA Botanicals, an organic high-potency skincare house based in Stockholm. The objective was to merge Nordic minimalism with tactile clinical sophistication, creating an identity that communicates pure efficacy and sustainable luxury.',
    featured: true,
    order: 1,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248597359-5778a4816c27?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Brand Strategy', 'Logo & Wordmark Design', 'Typography System', 'Brand Guidelines', 'Social Media Templates'],
    toolsUsed: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop', 'Figma'],
    clientCountry: 'Sweden',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'A Nordic skincare line needed a brand refresh to expand into international department stores and premium direct-to-consumer markets across North America and Europe.',
      challenge: 'Balancing minimalist Nordic calmness with strong premium shelf presence in an oversaturated bio-beauty market.',
      creativeDirection: 'Sculptural serif typography paired with warm muted stone tones, generous white space, and tactile blind-emboss textures.',
      designSolution: 'Developed an interlocking geometric monogram and a serene typographic hierarchy that scales seamlessly from 15ml dropper bottles to global e-commerce banners.',
      colorPalette: ['#1C1E1B', '#C8BBA8', '#E6E1D9', '#635B4F'],
      deliverables: ['Primary Brandmark', 'Secondary Badge', 'Full 48-Page Brand Manual', 'Packaging Style Guide']
    }
  },
  {
    id: 'proj-2',
    title: 'KRONOS Capital — Global FinTech Identity',
    category: 'Brand Identity',
    industry: 'Technology & SaaS',
    shortDescription: 'Precision brand architecture and visual design system for an institutional quantitative investment platform.',
    fullDescription: 'KRONOS Capital delivers algorithmic liquidity to institutional investors. The brand identity required a sense of absolute cryptographic stability, sharp mathematical rhythm, and modern financial authority.',
    featured: true,
    order: 2,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Visual Identity System', 'Grid Architecture', 'Iconography', 'Pitch Deck Design'],
    toolsUsed: ['Adobe Illustrator', 'Figma', 'Photoshop'],
    clientCountry: 'United Kingdom',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Rebranding an institutional trading protocol handling over $2B in transaction volume into a modern financial powerhouse.',
      challenge: 'Financial services often look either dated and bureaucratic or overly flashy like crypto experiments. The client needed quiet institutional stature.',
      creativeDirection: 'Deep obsidian backgrounds, laser-sharp cobalt blue accents, and a custom variable sans-serif built on isometric precision.',
      designSolution: 'Engineered a modular K-glyph formed by convergent data lines symbolizing high-frequency liquidity, paired with a clear hierarchy.',
      colorPalette: ['#0A0D14', '#1E40AF', '#38BDF8', '#94A3B8'],
      deliverables: ['Dynamic Logo System', 'Executive Presentation Deck', 'Brand Book', 'Digital Asset Suite']
    }
  },
  {
    id: 'proj-3',
    title: 'VALO Atelier — Haute Horlogerie & Jewelry',
    category: 'Brand Identity',
    industry: 'Luxury & Jewelry',
    shortDescription: 'Timeless luxury identity and monogram system for a Geneva bespoke watchmaking studio.',
    fullDescription: 'VALO Atelier produces hand-finished mechanical timepieces in micro-editions. The identity required an uncompromising level of typographic restraint, drawing inspiration from classical Swiss watchmaking heritage with contemporary architectural lines.',
    featured: false,
    order: 3,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Monogram Design', 'Brand Identity', 'Packaging Guidelines', 'Certificate of Authenticity'],
    toolsUsed: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop'],
    clientCountry: 'Switzerland',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Creation of a comprehensive luxury identity for a high-end Swiss horological workshop catering to private collectors worldwide.',
      challenge: 'Reflecting micro-millimeter craftsmanship without appearing nostalgic or overly antique.',
      creativeDirection: 'High-contrast modern serif wordmark, custom interlocking V-A crest, and warm champagne foil stamping.',
      designSolution: 'Developed an understated identity system that is laser-engraved onto watch movements, embossed on leather boxes, and showcased in collector catalogs.',
      colorPalette: ['#121316', '#C7A76E', '#F4EFE6', '#4B4D52'],
      deliverables: ['Laser-Ready Watch Crest', 'Bespoke Typography Rules', 'Collector Box Identity', 'Wax Seal Specification']
    }
  },
  {
    id: 'proj-4',
    title: 'SOLARIS — Architectural Studio Identity',
    category: 'Brand Identity',
    industry: 'Real Estate & Architecture',
    shortDescription: 'Brutal-modernist identity system for an architectural firm specializing in climate-positive residential builds.',
    fullDescription: 'SOLARIS Architects design sculptural, light-harvesting residences in Mediterranean and desert climates. The visual identity reflects the interplay between concrete mass and solar illumination.',
    featured: false,
    order: 4,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Identity System', 'Monograph Design', 'Site Signage', 'Digital Grid'],
    toolsUsed: ['Illustrator', 'InDesign', 'Photoshop'],
    clientCountry: 'Spain',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Developing a complete visual brand for an avant-garde architectural practice expanding into international luxury resort developments.',
      challenge: 'Letting the firm’s architectural photography take center stage while establishing an unforgettable typographic signature.',
      creativeDirection: 'Monospaced structure paired with bold condensed display type, terracotta accents, and architectural grid layouts.',
      designSolution: 'Constructed an architectural grid layout system where every business card, portfolio sheet, and project proposal functions like an architectural blueprint.',
      colorPalette: ['#18191C', '#C25D38', '#EAE6E1', '#787672'],
      deliverables: ['Logo & Architectural Stamp', 'Project Folio Templates', 'Signage Guidelines', 'Proposal Deck']
    }
  },
  {
    id: 'proj-5',
    title: 'ORIGIN Roast — Specialty Coffee Roasters',
    category: 'Brand Identity',
    industry: 'Food & Beverage',
    shortDescription: 'Terroir-focused visual identity and packaging system for an artisanal micro-roaster.',
    fullDescription: 'ORIGIN sources single-estate coffee beans directly from high-altitude microlots. The brand identity highlights the geographic origin coordinates, elevation data, and meticulous tasting notes in an editorial aesthetic.',
    featured: false,
    order: 5,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Visual Identity', 'Packaging Label System', 'Storefront Graphics', 'Merchandise Design'],
    toolsUsed: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    clientCountry: 'Australia',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Crafting the full brand ecosystem for a Melbourne specialty roastery supplying boutique cafes across the Asia-Pacific region.',
      challenge: 'Differentiating from typical rustic coffee tropes while maintaining authenticity and craft warmth.',
      creativeDirection: 'Crisp editorial typographic badges, topographic elevation line art, and warm kraft textures.',
      designSolution: 'Designed a modular label system where baristas can stamp roasting dates and processing methods directly on offset-printed bag sleeves.',
      colorPalette: ['#1F1A17', '#9A5B32', '#EFE9DE', '#534840'],
      deliverables: ['Roastery Identity System', 'Modular Bag Dielines', 'Coffee Flavor Wheel', 'Cafe Collateral']
    }
  },

  // 2. SOCIAL MEDIA DESIGN (7 projects)
  {
    id: 'proj-6',
    title: 'VERVE Active — High-Conversion Instagram Carousel System',
    category: 'Social Media Design',
    industry: 'Fitness & Wellness',
    shortDescription: 'High-engagement educational carousel frameworks and athletic campaign creatives.',
    fullDescription: 'A multi-part social media design system created for VERVE Activewear. Combining high-energy athletic photography, bold statistical callouts, and multi-slide storytelling to boost organic saves and ad conversion.',
    featured: true,
    order: 6,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Carousel System Design', 'Paid Ad Creatives', 'Figma Template Kit', 'Story Highlights'],
    toolsUsed: ['Figma', 'Adobe Photoshop', 'Illustrator'],
    clientCountry: 'United States',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Designing a modular 10-slide carousel architecture for a performance apparel brand looking to educate fitness consumers on fabric technology.',
      challenge: 'Preventing drop-off across swipeable slides and translating technical textile specs into exciting, digestible visuals.',
      creativeDirection: 'Dynamic kinetic typography, high-contrast dark mode canvas, neon kinetic accents, and progressive visual hooks.',
      designSolution: 'Delivered a 30-template Figma kit that increased average carousel swipe-through rate by 42% in client testing.',
      colorPalette: ['#0B0C10', '#1F2833', '#66FCF1', '#45A29E'],
      deliverables: ['30+ Master Carousel Templates', '15 Story Motion Assets', 'Ad Creative Set (4:5 & 9:16)']
    }
  },
  {
    id: 'proj-7',
    title: 'NOIR Editorial — Luxury Fashion Social Campaign',
    category: 'Social Media Design',
    industry: 'Fashion & Luxury',
    shortDescription: 'Runway season launch campaign and Instagram grid narrative for an independent Parisian designer.',
    fullDescription: 'A bespoke social media identity engineered for Paris Fashion Week runway collection launch. The design utilizes high-fashion editorial typography, asymmetric collage layouts, and seamless grid transitions.',
    featured: false,
    order: 7,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Campaign Art Direction', 'Instagram Grid Strategy', 'Story Templates', 'Reels Cover Art'],
    toolsUsed: ['Photoshop', 'InDesign', 'Figma'],
    clientCountry: 'France',
    aspectRatio: 'portrait',
    caseStudy: {
      overview: 'Creating an exclusive visual narrative for an autumn/winter haute couture release across digital social touchpoints.',
      challenge: 'Translating runway grandeur into mobile screens without losing the nuanced texture of hand-woven garments.',
      creativeDirection: 'Monochrome dominance, high-grain film scans, and razor-sharp typographic annotations.',
      designSolution: 'Built a 9-post interlocking grid sequence with paired stories that drove record organic saves during collection preorder week.',
      colorPalette: ['#000000', '#F5F5F5', '#8C8C8C', '#B59458'],
      deliverables: ['Launch Grid System', '20 Editorial Story Templates', 'VIP Invitation Assets']
    }
  },
  {
    id: 'proj-8',
    title: 'NEXUS SaaS — B2B LinkedIn Carousel Suite',
    category: 'Social Media Design',
    industry: 'Technology & SaaS',
    shortDescription: 'Thought leadership carousels and feature spotlight assets for an enterprise cloud orchestration tool.',
    fullDescription: 'NEXUS SaaS needed a structured visual format to publish technical engineering insights and ROI benchmarks on LinkedIn. The solution bridges deep technical credibility with slick modern UI aesthetic.',
    featured: false,
    order: 8,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['LinkedIn Slide Decks', 'Data Infographics', 'Social Brand Templates'],
    toolsUsed: ['Figma', 'Illustrator'],
    clientCountry: 'Germany',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Designing an authoritative B2B social content engine for developer-focused cloud software.',
      challenge: 'Complex system architecture diagrams were hard to read on mobile LinkedIn feeds.',
      creativeDirection: 'Clean dark UI styling, syntax-highlighted code blocks, and crisp isometric data charts.',
      designSolution: 'Crafted slide templates featuring bold punchy headers, bite-sized metrics, and clear slide indicators.',
      colorPalette: ['#0D1117', '#161B22', '#58A6FF', '#7EE787'],
      deliverables: ['12 Ready-to-Post Slide Decks', 'Component Design Kit', 'Typography Hierarchy Guide']
    }
  },
  {
    id: 'proj-9',
    title: 'LUMINA Skincare — Meta Ad Creative Matrix',
    category: 'Social Media Design',
    industry: 'Skincare & Cosmetics',
    shortDescription: 'High-converting UGC overlay frames, comparison graphics, and ingredient breakdown ad creatives.',
    fullDescription: 'Performance creative suite engineered for Facebook and Instagram Ads. Designed with eye-level hooks, before/after compliance styling, and benefit callouts that drove a 3.4x return on ad spend.',
    featured: false,
    order: 9,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Performance Ad Design', 'Hook Visual Assets', 'A/B Testing Variants'],
    toolsUsed: ['Photoshop', 'Figma', 'Illustrator'],
    clientCountry: 'Canada',
    aspectRatio: 'portrait',
    caseStudy: {
      overview: 'Optimizing paid acquisition creative for a clean beauty brand scaling past $100k/mo ad spend.',
      challenge: 'Ad fatigue and rising CPMs demanded a fresh library of high-impact visual formats.',
      creativeDirection: 'Minimalist medical-grade typography, vibrant product cutouts, and clear consumer value propositions.',
      designSolution: 'Developed 24 dynamic ad creative variations testing different angles (Clinical Proof, Ingredient Highlight, Customer Review).',
      colorPalette: ['#FFF8F0', '#2E282A', '#D4A373', '#CCD5AE'],
      deliverables: ['24 Multi-Format Ad Creatives', 'UGC Graphic Overlay Kit', 'Motion Ready Assets']
    }
  },
  {
    id: 'proj-10',
    title: 'ATELIER Dulce — Artisan Patisserie Social System',
    category: 'Social Media Design',
    industry: 'Restaurant & Food',
    shortDescription: 'Warm, mouth-watering social media identity and daily menu story templates for a boutique pastry shop.',
    fullDescription: 'Visual identity system for daily pastry announcements, seasonal menus, and behind-the-scenes bakery artisan stories.',
    featured: false,
    order: 10,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Social Brand Strategy', 'Story Templates', 'Sticker Pack'],
    toolsUsed: ['Photoshop', 'Illustrator', 'Figma'],
    clientCountry: 'Spain',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Branding a boutique French-Spanish pastry house on Instagram to drive daily morning foot traffic.',
      challenge: 'Making daily menu updates fast for the head chef while keeping the feed polished.',
      creativeDirection: 'Warm cream, rich chocolate brown, and vintage typographic stamps.',
      designSolution: 'Created one-click editable mobile story templates allowing instant menu swaps.',
      colorPalette: ['#2B1B17', '#F5EBE6', '#C48B71', '#D4AF37'],
      deliverables: ['15 Social Templates', 'Custom Digital Sticker Pack', 'Highlight Badges']
    }
  },
  {
    id: 'proj-11',
    title: 'VOLT Motors — Supercar Social Reveal Campaign',
    category: 'Social Media Design',
    industry: 'Automotive',
    shortDescription: 'Teaser graphics, countdown stories, and spec sheet carousel visuals for an all-electric hypercar concept.',
    fullDescription: 'High-adrenaline social media creative package for an electric performance vehicle announcement. Dark aerodynamic styling with neon laser contours.',
    featured: false,
    order: 11,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Teaser Campaign Design', 'Technical Spec Carousels', 'Key visual Assets'],
    toolsUsed: ['Photoshop', 'Illustrator', 'Lightroom'],
    clientCountry: 'United Arab Emirates',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Executing a 2-week digital teaser campaign leading up to an international auto show reveal.',
      challenge: 'Revealing the silhouette and power specs without spoiling the final bodywork.',
      creativeDirection: 'Low-key studio lighting highlights, neon rim accents, and high-impact monospace telemetry.',
      designSolution: 'Engineered a 5-stage progressive reveal sequence that generated over 250,000 pre-orders and inquiries.',
      colorPalette: ['#050505', '#111111', '#00FF66', '#FFFFFF'],
      deliverables: ['10 Teaser Graphic Assets', '5 Technical Spec Carousels', 'Countdown Suite']
    }
  },
  {
    id: 'proj-12',
    title: 'SYNTH Conference — Global Tech Summit Social Identity',
    category: 'Social Media Design',
    industry: 'Technology & SaaS',
    shortDescription: 'Speaker announcement cards, agenda slides, and live quote graphics for a 10,000-attendee AI conference.',
    fullDescription: 'Complete social media broadcast kit for an international artificial intelligence symposium in San Francisco.',
    featured: false,
    order: 12,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Speaker Cards', 'Live Social Assets', 'Event Countdown Kit'],
    toolsUsed: ['Figma', 'Photoshop'],
    clientCountry: 'United States',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Designing rapid-turnaround social assets for a major 3-day tech event with 60+ keynote speakers.',
      challenge: 'Maintaining brand consistency across dozens of headshots with varying lighting conditions.',
      creativeDirection: 'Duotone gradient mapping, bold Swiss typographic layout, and cybernetic line patterns.',
      designSolution: 'Created an automated Figma template system that enabled the social team to generate speaker cards in under 60 seconds.',
      colorPalette: ['#0A0915', '#6366F1', '#A855F7', '#EC4899'],
      deliverables: ['60+ Speaker Cards', 'Live Quote Template Suite', 'Sponsor Recognition Badges']
    }
  },

  // 3. ADVERTISING & MARKETING (6 projects)
  {
    id: 'proj-13',
    title: 'AERO Jet Airways — Luxury OOH Billboard Campaign',
    category: 'Advertising & Marketing',
    industry: 'Luxury & Travel',
    shortDescription: 'Large-format airport terminal billboards and premium magazine advertising for private aviation charter.',
    fullDescription: 'High-concept international outdoor advertising campaign deployed across VIP airport terminals in London, Zurich, and Dubai.',
    featured: true,
    order: 13,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['OOH Billboard Design', 'Print Advertising Specs', 'Creative Copy Art Direction'],
    toolsUsed: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    clientCountry: 'United Kingdom',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Positioning a private aviation charter service to high-net-worth travelers during peak European winter seasons.',
      challenge: 'Communicating seamless luxury and time-saving efficiency within 3 seconds of traveler dwell time.',
      creativeDirection: 'Monochrome runway horizons, minimalist typography, and the tagline "Time, Reclaimed".',
      designSolution: 'Constructed sweeping panoramic visual layouts with pristine high-resolution print dielines formatted for airport digital LED screens and lightboxes.',
      colorPalette: ['#0B0E14', '#1E293B', '#E2E8F0', '#D4AF37'],
      deliverables: ['12 Billboard Formats', 'Financial Times Print Ad Spread', 'Digital Airport Lightbox Suite']
    }
  },
  {
    id: 'proj-14',
    title: 'VITA Pure — Organic Cold-Pressed Launch Campaign',
    category: 'Advertising & Marketing',
    industry: 'Food & Beverage',
    shortDescription: 'Multi-channel digital ad campaign and point-of-sale display collateral for an organic beverage line.',
    fullDescription: 'Dynamic marketing campaign showcasing cold-pressed botanical ingredients, zero refined sugar, and bio-nutritional benefits.',
    featured: false,
    order: 14,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Digital Display Banners', 'POS Poster Series', 'Ad Copy Integration'],
    toolsUsed: ['Photoshop', 'Illustrator'],
    clientCountry: 'United States',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Launching a new beverage product line across 400 premium grocery stores nationwide.',
      challenge: 'Attracting health-conscious consumers away from established heritage juice brands.',
      creativeDirection: 'Vibrant botanical macro photography, splash dynamics, and clear nutritional seals.',
      designSolution: 'Designed a suite of 20 banner sizes and endcap posters highlighting fresh whole-fruit origins.',
      colorPalette: ['#FFFBF0', '#2D5A27', '#E07A5F', '#3D405B'],
      deliverables: ['Full IAB Digital Banner Set', 'Grocery Endcap Posters', 'Retail Shelf Talkers']
    }
  },
  {
    id: 'proj-15',
    title: 'THE HEIGHTS — Penthouse Real Estate Pitch Deck',
    category: 'Advertising & Marketing',
    industry: 'Real Estate & Architecture',
    shortDescription: 'Ultra-luxury investor folio and sales deck for a $45M waterfront architectural residence.',
    fullDescription: 'High-end marketing and sales presentation for international high-net-worth real estate buyers.',
    featured: false,
    order: 15,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Pitch Deck Design', 'Brochure Layout', 'Architectural Photo Retouching'],
    toolsUsed: ['InDesign', 'Figma', 'Photoshop'],
    clientCountry: 'Singapore',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Designing an executive pitch deck and physical presentation binder for a landmark skyscraper penthouse.',
      challenge: 'Conveying architectural prestige without cluttering the presentation with overwhelming financial data.',
      creativeDirection: 'Refined editorial layouts, architectural floor plan vectors, and bronze accent borders.',
      designSolution: 'Built a 32-slide interactive PDF and printed folio that resulted in a private sale within 60 days.',
      colorPalette: ['#141416', '#323238', '#C5A059', '#FFFFFF'],
      deliverables: ['Executive Pitch Deck (Interactive)', 'Hardbound Folio Dielines', 'Floor Plan Visualizations']
    }
  },
  {
    id: 'proj-16',
    title: 'CYBERON — Enterprise Security Marketing Collateral',
    category: 'Advertising & Marketing',
    industry: 'Technology & SaaS',
    shortDescription: 'Conversion ad suite and whitepaper design system for a SOC2-compliant zero-trust cloud network.',
    fullDescription: 'Comprehensive marketing collateral spanning digital ads, solution briefs, and trade show banners.',
    featured: false,
    order: 16,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Whitepaper Layout', 'Trade Show Graphics', 'Google Display Ads'],
    toolsUsed: ['Illustrator', 'InDesign', 'Figma'],
    clientCountry: 'Germany',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Modernizing enterprise marketing assets for a B2B cybersecurity vendor competing with legacy giants.',
      challenge: 'Making complex infrastructure encryption topics visually engaging for C-suite decision makers.',
      creativeDirection: 'Clean dark mode canvases, neon node network vectors, and clear ROI infographics.',
      designSolution: 'Delivered an integrated campaign that doubled lead downloads on Gartner and LinkedIn channels.',
      colorPalette: ['#050811', '#0F172A', '#06B6D4', '#10B981'],
      deliverables: ['Technical Whitepaper System', '10 Retargeting Banner Suites', 'Conference Booth Backdrops']
    }
  },
  {
    id: 'proj-17',
    title: 'TERRA Earth — Sustainable Apparel Campaign',
    category: 'Advertising & Marketing',
    industry: 'Fashion & Luxury',
    shortDescription: 'Eco-conscious visual marketing campaign highlighting zero-waste closed-loop circular cotton.',
    fullDescription: 'Brand marketing campaign integrating environmental transparency data into compelling consumer visuals.',
    featured: false,
    order: 17,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Campaign Visuals', 'Digital Lookbook', 'Retail Display Graphics'],
    toolsUsed: ['Photoshop', 'InDesign'],
    clientCountry: 'Netherlands',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Designing an impact-driven retail campaign for an organic apparel company.',
      challenge: 'Avoiding cliché greenwashed imagery while clearly presenting environmental lifecycle data.',
      creativeDirection: 'Earthy unbleached paper textures, raw textile macros, and clean Swiss typography.',
      designSolution: 'Developed visual storytelling tags and marketing cards explaining how every garment diverts textile waste.',
      colorPalette: ['#2F3E46', '#354F52', '#84A98C', '#CAD2C5'],
      deliverables: ['Marketing Campaign Deck', 'Product Swing Tags', 'Social Video Overlays']
    }
  },
  {
    id: 'proj-18',
    title: 'SANTORINI Grand — Michelin Restaurant Launch Collateral',
    category: 'Advertising & Marketing',
    industry: 'Restaurant & Food',
    shortDescription: 'VIP opening invitations, street poster campaign, and press kit design for a Mediterranean culinary landmark.',
    fullDescription: 'Art-directed promotional collateral for the grand opening of a fine-dining Aegean restaurant.',
    featured: false,
    order: 18,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Press Kit Design', 'VIP Invitations', 'Outdoor Posters'],
    toolsUsed: ['InDesign', 'Photoshop', 'Illustrator'],
    clientCountry: 'Greece',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Creating the visual collateral for an exclusive culinary opening event attended by international food critics.',
      challenge: 'Capturing the sensory luxury of Aegean coastal cuisine in physical and digital touchpoints.',
      creativeDirection: 'Deep Aegean cobalt, bleached limestone white, gold foil edge gilding, and custom calligraphy.',
      designSolution: 'Crafted embossed press kits and invitations that generated full-capacity bookings for the first 90 days.',
      colorPalette: ['#0A192F', '#0077B6', '#FFFFFF', '#DDA15E'],
      deliverables: ['Embossed Invitation Suite', 'Digital Press Kit', 'Opening Event Posters']
    }
  },

  // 4. PACKAGING DESIGN (4 projects)
  {
    id: 'proj-19',
    title: 'ELIXIR N°7 — Botanical Face Oil Packaging',
    category: 'Packaging Design',
    industry: 'Skincare & Cosmetics',
    shortDescription: 'Luxury amber dropper bottle, embossed rigid box, and tactile blind-debossed labeling.',
    fullDescription: 'Packaging architecture and label design for an organic bio-active facial oil formulated in Provence.',
    featured: true,
    order: 19,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1608248597359-5778a4816c27?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop'
    ],
    servicesProvided: ['Bottle Label Dieline', 'Rigid Box Packaging', 'Foil & Emboss Spec', 'Product Visualization'],
    toolsUsed: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop'],
    clientCountry: 'France',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Designing an unboxing experience for an ultra-luxury $180 botanical serum.',
      challenge: 'Adhering to strict international cosmetic labeling laws without overcrowding the minimalist aesthetic.',
      creativeDirection: 'Amber ultraviolet glass, textured Italian cotton paper, matte gold hot stamping, and custom dielines.',
      designSolution: 'Engineered a slide-out rigid box with a velvet-lined cradle that secures the dropper bottle in transport.',
      colorPalette: ['#1C1B18', '#C5A880', '#EAE6DF', '#61584D'],
      deliverables: ['Print-Ready Vector Dielines', 'Full Spot UV & Foil Layers', '3D Photorealistic Mockups']
    }
  },
  {
    id: 'proj-20',
    title: 'KYOTO Matcha — Ceremonial Grade Tea Tin Packaging',
    category: 'Packaging Design',
    industry: 'Food & Beverage',
    shortDescription: 'Minimalist aluminum canister, washi paper band, and traditional Japanese crest seal.',
    fullDescription: 'Packaging design for a single-harvest Uji ceremonial matcha exported to international tea sommeliers.',
    featured: false,
    order: 20,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Canister Print Wrap', 'Washi Tape Seal Design', 'Packaging Guidelines'],
    toolsUsed: ['Illustrator', 'Photoshop'],
    clientCountry: 'Japan',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Packaging redesign for a 4th-generation Kyoto tea estate expanding to European specialty boutiques.',
      challenge: 'Respecting traditional Zen tea aesthetics while appealing to modern Western luxury buyers.',
      creativeDirection: 'Matte black metal, textured forest green washi wrap, and micro-embossed silver foil calligraphy.',
      designSolution: 'Created a hermetically sealed aluminum tin wrapped in debossed Japanese paper with harvest coordinates.',
      colorPalette: ['#121614', '#2D4A3E', '#8F9779', '#DCD6CD'],
      deliverables: ['30g & 100g Canister Dielines', 'Tamper-Evident Seal Vectors', 'Retail Gift Box']
    }
  },
  {
    id: 'proj-21',
    title: 'ODYSSEY Parfum — Bespoke Fragrance Box Suite',
    category: 'Packaging Design',
    industry: 'Luxury & Jewelry',
    shortDescription: 'Heavy-weight glass bottle label, custom shoulder box, and textured linen packaging wrap.',
    fullDescription: 'Packaging architecture for a niche haute parfumerie collection celebrating mythic Mediterranean voyages.',
    featured: false,
    order: 21,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Shoulder Box Dieline', 'Metallic Plate Label', 'Linen Texture Curation'],
    toolsUsed: ['Illustrator', 'InDesign', 'Photoshop'],
    clientCountry: 'Italy',
    aspectRatio: 'portrait',
    caseStudy: {
      overview: 'Crafting packaging for a limited batch of 500 numbered luxury fragrances.',
      challenge: 'Creating a packaging weight and sensory tactility that matches a €350 price point.',
      creativeDirection: 'Brushed brass metal labels, deep charcoal book-cloth paper, and bespoke architectural monogram.',
      designSolution: 'Designed a magnetic rigid shoulder box that clicks shut with reassuring acoustic precision.',
      colorPalette: ['#151619', '#B89758', '#E6E1D8', '#42454D'],
      deliverables: ['Complete Packaging Blueprint', 'Brass Plate Vector Art', 'Numbered Certificate Insert']
    }
  },
  {
    id: 'proj-22',
    title: 'VALLEY Roasters — Biodegradable Coffee Bag System',
    category: 'Packaging Design',
    industry: 'Food & Beverage',
    shortDescription: 'Compostable matte pouch, color-coded origin tasting cards, and degassing valve integration.',
    fullDescription: 'Eco-friendly retail packaging system designed for a sustainable micro-roastery with color-coded flavor profiles.',
    featured: false,
    order: 22,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Pouch Print Dielines', 'Modular Origin Label System', 'Flavor Palette System'],
    toolsUsed: ['Illustrator', 'InDesign'],
    clientCountry: 'Canada',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Developing a unified packaging solution that can accommodate 12 rotating seasonal single-origin beans.',
      challenge: 'Keeping production print costs low while giving each origin a custom, vibrant identity.',
      creativeDirection: 'Neutral kraft substrate with custom color-coded wrap labels and flavor matrix iconography.',
      designSolution: 'Produced a master pre-printed matte pouch coupled with high-finish custom origin wrap stickers.',
      colorPalette: ['#231F20', '#E56B55', '#3E8989', '#F4EAD4'],
      deliverables: ['Master Pouch Dieline', '12 Regional Origin Stickers', 'Tasting Note Icon Matrix']
    }
  },

  // 5. PRINT DESIGN (5 projects)
  {
    id: 'proj-23',
    title: 'MONOLITH — Architectural Monograph Book',
    category: 'Print Design',
    industry: 'Real Estate & Architecture',
    shortDescription: 'Hardcover 240-page architectural monograph with Swiss grid typography and linen binding.',
    fullDescription: 'Editorial art direction and layout design for a retrospective coffee table book celebrating contemporary concrete residences.',
    featured: true,
    order: 23,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Editorial Layout', 'Grid System Architecture', 'Typography Curation', 'Pre-Press CMYK Proofing'],
    toolsUsed: ['Adobe InDesign', 'Photoshop', 'Illustrator'],
    clientCountry: 'Germany',
    aspectRatio: 'portrait',
    caseStudy: {
      overview: 'Curating and designing a luxury 240-page monograph documenting brutalist residential architecture.',
      challenge: 'Harmonizing high-contrast monochrome photography with dense architectural essays and schematics.',
      creativeDirection: '12-column Swiss editorial grid, asymmetric negative space, and tactile charcoal bookcloth cover.',
      designSolution: 'Developed a rhythm of full-bleed photographic gatefolds interspersed with minimalist typography pages.',
      colorPalette: ['#1A1A1A', '#F9F9F9', '#707070', '#C24B27'],
      deliverables: ['Complete 240-Page InDesign Master', 'Embossed Linen Cover Dieline', 'Color Separation Profiles']
    }
  },
  {
    id: 'proj-24',
    title: 'ORBIT Capital — Annual ESG Sustainability Report',
    category: 'Print Design',
    industry: 'Technology & SaaS',
    shortDescription: '84-page corporate sustainability report featuring custom infographics, data charts, and accessible typography.',
    fullDescription: 'Comprehensive corporate report communicating carbon reduction milestones and social governance metrics.',
    featured: false,
    order: 24,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Report Layout Design', 'Infographic Vector Suite', 'Print & Digital PDF Prep'],
    toolsUsed: ['InDesign', 'Illustrator', 'Figma'],
    clientCountry: 'United Kingdom',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Designing an annual report for stakeholders that conveys deep environmental metrics with clarity and visual prestige.',
      challenge: 'Transforming dense spreadsheet datasets into intuitive, beautiful charts.',
      creativeDirection: 'Clean editorial margins, sustainable deep forest green accents, and structured typography.',
      designSolution: 'Crafted 40+ custom vector charts and a modular page template suite used across print and digital editions.',
      colorPalette: ['#0B1B13', '#164E36', '#22C55E', '#F0FDF4'],
      deliverables: ['84-Page Master Report', '40+ Custom Vector Infographics', 'Interactive Web PDF']
    }
  },
  {
    id: 'proj-25',
    title: 'LE JARDIN — Michelin Menu & Stationery Suite',
    category: 'Print Design',
    industry: 'Restaurant & Food',
    shortDescription: 'Embossed leather-bound seasonal tasting menu, wine list, and custom wax-sealed stationery.',
    fullDescription: 'Tactile print collateral designed for a 3-star Michelin botanical restaurant in the French countryside.',
    featured: false,
    order: 25,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Menu Engineering & Layout', 'Stationery Dielines', 'Paper Stock Selection'],
    toolsUsed: ['InDesign', 'Illustrator', 'Photoshop'],
    clientCountry: 'France',
    aspectRatio: 'portrait',
    caseStudy: {
      overview: 'Designing the daily culinary print suite for a landmark culinary destination.',
      challenge: 'Menus change weekly based on harvest, requiring an easily printable yet opulent insert system.',
      creativeDirection: 'Heavyweight deckle-edge watercolor paper, olive green foil stamping, and bespoke calligraphy.',
      designSolution: 'Engineered a leather folder with hidden brass binding posts allowing rapid paper updates.',
      colorPalette: ['#1F241C', '#4A5B43', '#D6CEBE', '#A98448'],
      deliverables: ['Leather Menu Folder Blueprints', 'Seasonal Insert Layouts', 'Wax Seal Matrix']
    }
  },
  {
    id: 'proj-26',
    title: 'BIENNALE 2024 — Contemporary Art Exhibition Catalog',
    category: 'Print Design',
    industry: 'Fashion & Luxury',
    shortDescription: 'Experimental layout, translucent vellum dividers, and vibrant fluorescent spot-color printing.',
    fullDescription: 'Exhibition catalog and promotional collateral for an international contemporary sculpture exhibition.',
    featured: false,
    order: 26,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Exhibition Catalog Design', 'Poster Series', 'Gallery Map'],
    toolsUsed: ['InDesign', 'Photoshop', 'Illustrator'],
    clientCountry: 'Italy',
    aspectRatio: 'portrait',
    caseStudy: {
      overview: 'Designing the official 160-page companion catalog for a major European arts festival.',
      challenge: 'Representing 35 artists with vastly different artistic mediums within a cohesive typographic vessel.',
      creativeDirection: 'Avant-garde grid systems, neon spot Pantone inks, and translucent overlay pages.',
      designSolution: 'Utilized contrasting paper stocks and dynamic column widths to echo the three-dimensional art pieces.',
      colorPalette: ['#101010', '#FF3366', '#33CCFF', '#FFFFFF'],
      deliverables: ['160-Page Printed Catalog', 'Screen-Printed Posters', 'Wayfinding Map']
    }
  },
  {
    id: 'proj-27',
    title: 'VILLA SERENA — Luxury Estate Architectural Folio',
    category: 'Print Design',
    industry: 'Real Estate & Architecture',
    shortDescription: 'Custom cloth-covered portfolio box with tipped-in photography prints and floorplan vellums.',
    fullDescription: 'High-end physical marketing box crafted for private showings of an ultra-luxury Mediterranean villa estate.',
    featured: false,
    order: 27,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Folio Box Design', 'Floorplan Schematics', 'Photography Layout'],
    toolsUsed: ['InDesign', 'Photoshop', 'Illustrator'],
    clientCountry: 'Monaco',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Creating an ultra-exclusive presentation keepsake for prospective buyers of a €30M estate.',
      challenge: 'Standard real estate brochures fail to justify multi-million euro price valuations.',
      creativeDirection: 'Custom clamshell presentation box in raw sand linen with metallic bronze debossed lettering.',
      designSolution: 'Delivered an archival collector box containing 15 individual art prints and architectural tracing sheets.',
      colorPalette: ['#23211F', '#B08E66', '#EDE8E0', '#635D54'],
      deliverables: ['Custom Clamshell Box Dielines', '15 Archival Art Prints', 'Vellum Floor Plan Overlays']
    }
  },

  // 6. YOUTUBE & CONTENT (5 projects)
  {
    id: 'proj-28',
    title: 'TECH PULSE — High-CTR YouTube Rebrand & Thumbnail System',
    category: 'YouTube & Content',
    industry: 'Technology & SaaS',
    shortDescription: 'Algorithmic CTR-boosting thumbnail framework and complete channel rebrand for a 1.2M subscriber tech creator.',
    fullDescription: 'Comprehensive channel visual identity and high-contrast thumbnail design strategy that increased average CTR from 5.2% to 11.8%.',
    featured: true,
    order: 28,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Thumbnail Master Framework', 'Channel Banner Art', 'Lower Thirds & End-Cards', 'Thumbnail A/B Testing Kits'],
    toolsUsed: ['Photoshop', 'Illustrator', 'Figma'],
    clientCountry: 'United States',
    aspectRatio: 'video',
    caseStudy: {
      overview: 'Revamping the visual presence of a fast-growing consumer electronics and AI review channel.',
      challenge: 'Overcoming thumbnail visual clutter and thumbnail fatigue in a hyper-competitive tech niche.',
      creativeDirection: 'Subject isolation, dramatic cinematic lighting, clean 3-word focal typography, and punchy rim glows.',
      designSolution: 'Engineered a modular thumbnail system with distinct color-coded category badges (Flagship Review, Teardown, Comparison).',
      colorPalette: ['#0A0A0A', '#FF0033', '#00D2FF', '#FFFFFF'],
      deliverables: ['25+ High-CTR Thumbnail Templates', 'Full YouTube Channel Banner Suite', 'Stream Package Overlays']
    }
  },
  {
    id: 'proj-29',
    title: 'HORIZON Podcast — Video Show Brand & Cover System',
    category: 'YouTube & Content',
    industry: 'Technology & SaaS',
    shortDescription: 'Cinematic video podcast studio graphics, Spotify/Apple cover art, and YouTube episode thumbnails.',
    fullDescription: 'Visual identity system for a weekly long-form interview podcast featuring global venture capitalists and tech founders.',
    featured: false,
    order: 29,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Podcast Cover Art (3000x3000px)', 'Episode Thumbnail System', 'Visual Social Templates'],
    toolsUsed: ['Photoshop', 'Illustrator', 'Lightroom'],
    clientCountry: 'United Kingdom',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Building the visual brand for an executive business podcast launching on YouTube and Spotify.',
      challenge: 'Thumbnail legibility on small mobile screens while showcasing high-profile guest headshots.',
      creativeDirection: 'Studio portrait retouching, deep charcoal gradient backdrops, and signature geometric typography.',
      designSolution: 'Formulated a unified visual rulebook ensuring new episodes can be published with pristine quality in minutes.',
      colorPalette: ['#0E1117', '#F3F4F6', '#E11D48', '#3B82F6'],
      deliverables: ['Master Podcast Cover System', '10 Dynamic YouTube Thumbnails', 'Social Audiogram Graphics']
    }
  },
  {
    id: 'proj-30',
    title: 'THE CODE LAB — Developer Masterclass Visual Identity',
    category: 'YouTube & Content',
    industry: 'Technology & SaaS',
    shortDescription: 'Course slide deck graphics, YouTube educational thumbnails, and animated lower-third titles.',
    fullDescription: 'Visual system for a full-stack engineering channel and course platform focusing on modern web development architectures.',
    featured: false,
    order: 30,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Thumbnail Design Matrix', 'Course Slide Templates', 'Video Graphics'],
    toolsUsed: ['Figma', 'Photoshop'],
    clientCountry: 'Germany',
    aspectRatio: 'video',
    caseStudy: {
      overview: 'Designing educational visual assets for an online coding academy with 400,000 monthly viewers.',
      challenge: 'Coding videos often suffer from boring code screenshots. The client needed dynamic visual hooks.',
      creativeDirection: 'Terminal color coding, dark editor themes, neon glowing badges, and clear language identifiers.',
      designSolution: 'Constructed an icon-driven thumbnail template library that drove a 35% boost in course enrollment click-throughs.',
      colorPalette: ['#0D1117', '#1F242C', '#61AFEF', '#98C379'],
      deliverables: ['15 YouTube Thumbnail Sets', '100+ Slide Master Deck', 'Code Annotation Overlays']
    }
  },
  {
    id: 'proj-31',
    title: 'CHRONOS — Historical Documentary Channel Identity',
    category: 'YouTube & Content',
    industry: 'E-commerce & Media',
    shortDescription: 'Cinematic title cards, map graphics, and high-intrigue thumbnail compositions for a video documentary creator.',
    fullDescription: 'Visual branding for a cinematic YouTube history channel producing 40-minute mini-documentaries on world events.',
    featured: false,
    order: 31,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Documentary Thumbnails', 'Custom Map Overlays', 'Channel Branding'],
    toolsUsed: ['Photoshop', 'Illustrator'],
    clientCountry: 'Canada',
    aspectRatio: 'video',
    caseStudy: {
      overview: 'Creating high-curiosity thumbnails for narrative documentary storytelling.',
      challenge: 'Capturing historical gravitas without looking outdated or academic.',
      creativeDirection: 'Sepia and grain photo manipulation, dynamic lighting focal points, and urgent editorial typography.',
      designSolution: 'Developed an atmospheric thumbnail style that consistently ranks on YouTube trending pages.',
      colorPalette: ['#12100E', '#8C6D46', '#D4C5B9', '#B93826'],
      deliverables: ['12 Documentary Thumbnails', 'Channel Header Artwork', 'Historical Vector Asset Kit']
    }
  },
  {
    id: 'proj-32',
    title: 'VALOR Stream — Gaming Broadcast Overlay Suite',
    category: 'YouTube & Content',
    industry: 'Gaming & Esports',
    shortDescription: 'Twitch and YouTube streaming broadcast overlays, starting screens, and interactive stream alerts.',
    fullDescription: 'Custom broadcast graphic system designed for an esports commentator and gaming tournament host.',
    featured: false,
    order: 32,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Stream Graphic UI', 'Intermission Banners', 'YouTube Banner & Thumbnail Packages'],
    toolsUsed: ['Photoshop', 'Illustrator', 'Figma'],
    clientCountry: 'United States',
    aspectRatio: 'video',
    caseStudy: {
      overview: 'Designing an ultra-clean modular stream package for high-tier gaming livestreams.',
      challenge: 'Stream overlays must not obstruct in-game action while maintaining sponsor visibility.',
      creativeDirection: 'Cyberpunk minimalism, translucent HUD panels, and electric violet accents.',
      designSolution: 'Built a modular 4K OBS overlay kit featuring animated webcam frames, chat boxes, and sponsor carousels.',
      colorPalette: ['#0A0A12', '#181829', '#8B5CF6', '#06B6D4'],
      deliverables: ['Full OBS Scene Package', 'Stream Starting/BRB/Ending Screens', 'YouTube Highlight Thumbnails']
    }
  },

  // 7. WEB GRAPHICS (4 projects)
  {
    id: 'proj-33',
    title: 'SYNAPSE AI — SaaS Hero Visual Suite & Bento Grid Assets',
    category: 'Web Graphics',
    industry: 'Technology & SaaS',
    shortDescription: 'High-fidelity isometric product illustrations, dark-mode bento grid graphics, and hero UI visuals.',
    fullDescription: 'Visual asset system created for the marketing landing page of a next-generation neural search engine.',
    featured: true,
    order: 33,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Hero Illustration', 'Bento Grid Visual Components', 'Iconography System', 'Vector SVG Optimization'],
    toolsUsed: ['Figma', 'Illustrator', 'Photoshop'],
    clientCountry: 'United States',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Designing all visual graphic assets for a seed-funded AI search engine launch.',
      challenge: 'Translating abstract vector embeddings and neural weights into clear, captivating visuals.',
      creativeDirection: 'Prismatic light refraction, glass morphism layers, deep obsidian space, and vivid cyan nodes.',
      designSolution: 'Crafted 8 bespoke 3D-styled isometric illustrations and 24 UI icons that elevated landing page conversion by 28%.',
      colorPalette: ['#07080D', '#0F121C', '#00F0FF', '#7928CA'],
      deliverables: ['Hero Header 3D Composition', '6 Bento Grid Feature Cards', '24 Vector SVG Icon Suite']
    }
  },
  {
    id: 'proj-34',
    title: 'NOVA E-Com — Luxury Store Digital Asset System',
    category: 'Web Graphics',
    industry: 'E-commerce & Luxury',
    shortDescription: 'Hero banner compositions, promo badges, and seasonal collection web visual assets.',
    fullDescription: 'Comprehensive web graphic toolkit for an international designer home décor and furniture marketplace.',
    featured: false,
    order: 34,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['E-Commerce Hero Banners', 'Category Navigation Tiles', 'Promotional Badges'],
    toolsUsed: ['Photoshop', 'Figma'],
    clientCountry: 'Italy',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Upgrading the digital art direction for a multi-million euro luxury interior design platform.',
      challenge: 'Maintaining lightning-fast website load speeds while displaying rich architectural photography.',
      creativeDirection: 'Editorial typography overlays, warm earthy tones, and generous breathing room.',
      designSolution: 'Engineered responsive WebP graphic sets tailored for high-DPI desktop and mobile retina screens.',
      colorPalette: ['#1A1715', '#F5F0EB', '#A67C52', '#5A534B'],
      deliverables: ['12 Seasonal Homepage Banners', '8 Category Tiles', 'Email Newsletter Visual Kit']
    }
  },
  {
    id: 'proj-35',
    title: 'ATLAS Cloud — Interactive Architecture Infographics',
    category: 'Web Graphics',
    industry: 'Technology & SaaS',
    shortDescription: 'Vector system architecture diagrams, cloud workflow graphics, and interactive SVG illustrations.',
    fullDescription: 'Graphic design suite explaining multi-region database replication, latency routing, and security protocols.',
    featured: false,
    order: 35,
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['System Diagram Illustration', 'Interactive SVG Assets', 'Documentation Visuals'],
    toolsUsed: ['Illustrator', 'Figma'],
    clientCountry: 'Sweden',
    aspectRatio: 'landscape',
    caseStudy: {
      overview: 'Designing intuitive technical diagrams for developer documentation and enterprise sales pages.',
      challenge: 'Engineers struggled to parse cluttered flowcharts. The solution needed crisp, modular simplicity.',
      creativeDirection: 'Precision line weights, isometric perspective, clear color-coded data packet flows.',
      designSolution: 'Created an SVG component library allowing marketing and engineering teams to snap together new diagrams easily.',
      colorPalette: ['#0A0E1A', '#1E293B', '#38BDF8', '#F43F5E'],
      deliverables: ['10 Master Infrastructure Diagrams', 'Figma Flowchart UI Kit', 'Light & Dark Mode Exports']
    }
  },
  {
    id: 'proj-36',
    title: 'ELEVATE — Creative Studio Interactive Portfolio Graphics',
    category: 'Web Graphics',
    industry: 'Fashion & Luxury',
    shortDescription: 'Custom vector badge systems, abstract kinetic geometric shapes, and micro-interaction visuals.',
    fullDescription: 'Experimental visual artwork and digital graphic elements for an award-winning creative production house in Berlin.',
    featured: false,
    order: 36,
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop'],
    servicesProvided: ['Creative Vector Graphics', 'Sticker Badges', 'Micro-Interaction Assets'],
    toolsUsed: ['Illustrator', 'Photoshop', 'Figma'],
    clientCountry: 'Germany',
    aspectRatio: 'square',
    caseStudy: {
      overview: 'Creating an eccentric yet polished set of visual graphic assets for a boutique studio website.',
      challenge: 'Standing out in the global agency scene while maintaining sleek usability.',
      creativeDirection: 'Brutalist typography stamps, iridescent chrome textures, and minimalist wireframe geometry.',
      designSolution: 'Delivered an eclectic digital sticker and badge suite that anchors the studio’s interactive web portfolio.',
      colorPalette: ['#080808', '#FFFFFF', '#E0E0E0', '#FF4500'],
      deliverables: ['30+ Vector Studio Badges', 'Animated Micro-Graphic Set', 'Brand Sticker Pack']
    }
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Julian Vance',
    role: 'Creative Director',
    company: 'AURA Botanicals (Stockholm)',
    country: 'Sweden',
    testimonial:
      'Working with Muhammad Hamid was a revelation for our brand relaunch. His mastery of typography, spatial balance, and luxury restraint elevated our visual identity into something that commands instant respect in international department stores. Seamless communication, prompt delivery, and immaculate craftsmanship.',
    rating: 5,
    isSample: true,
  },
  {
    id: 'test-2',
    clientName: 'Elena Rostova',
    role: 'Head of Growth',
    company: 'KRONOS Capital (London)',
    country: 'United Kingdom',
    testimonial:
      'Muhammad has an uncanny ability to translate complex, data-heavy financial technologies into striking, institutional-grade visual design. Our pitch decks and brand collateral have directly helped us secure tier-1 institutional partnerships. Highly recommended for international founders.',
    rating: 5,
    isSample: true,
  },
  {
    id: 'test-3',
    clientName: 'Marcus Thorne',
    role: 'Founder & CEO',
    company: 'TECH PULSE Media (New York)',
    country: 'United States',
    testimonial:
      'The YouTube thumbnail frameworks and channel branding Muhammad engineered for us immediately lifted our CTR across the board. He understands algorithmic viewer psychology just as deeply as he understands color theory and design composition. A true top-tier designer.',
    rating: 5,
    isSample: true,
  },
  {
    id: 'test-4',
    clientName: 'Claire Duprès',
    role: 'Brand Manager',
    company: 'ODYSSEY Parfums (Paris)',
    country: 'France',
    testimonial:
      'From the custom dielines to the tactile foil stamping specifications, Muhammad treated our luxury fragrance packaging with obsessive care. The unboxing experience he designed has become one of our highest-praised customer touchpoints.',
    rating: 5,
    isSample: true,
  },
];

export const INITIAL_CLIENT_PROBLEMS = [
  {
    id: 'ads-performance',
    category: 'Ad Performance',
    iconName: 'MousePointerClick',
    clientProblem: 'Low Ad Conversion & Ignored Social Creatives',
    problemSummary:
      'Clients spending high budgets on Meta & Google Ads but seeing low click-through rates (CTR) because standard templates blend into feeds and lack an immediate visual hook.',
    solutionTitle: 'High-Retention Performance Creative Systems',
    solutionSteps: [
      'Engineered high-contrast visual focal points that stop the user scroll within 0.5 seconds.',
      'Refined typography hierarchy so core value propositions are readable instantly on mobile screens.',
      'Implemented psychological color anchoring that naturally directs attention straight to the Call-to-Action.',
    ],
    businessOutcome: 'Drastically improved click-through rates (CTR) and lowered cost per acquisition across paid ad campaigns.',
    metricBadge: '40%+ Higher Ad CTR',
  },
  {
    id: 'brand-inconsistency',
    category: 'Brand Identity',
    iconName: 'Palette',
    clientProblem: 'Disjointed Brand Identity & Weak Market Credibility',
    problemSummary:
      'Businesses having mismatched logos, irregular fonts, and inconsistent graphics across social media, presentations, and websites, which weakens client trust and perceived value.',
    solutionTitle: 'Unified Master Brand Identity & Design Guidelines',
    solutionSteps: [
      'Constructed scalable vector logomarks with strict clear-space and lockup rules for all digital and physical formats.',
      'Defined a bulletproof brand style guide including bespoke color palette architectures and paired font systems.',
      'Delivered turn-key brand asset kits so internal teams maintain 100% visual consistency effortlessly.',
    ],
    businessOutcome: 'Elevated perceived brand authority, allowing businesses to position themselves as premium industry leaders.',
    metricBadge: '100% Brand Consistency',
  },
  {
    id: 'packaging-shelf',
    category: 'Packaging & Retail',
    iconName: 'Package',
    clientProblem: 'Retail Packaging Lost on Crowded Shelves',
    problemSummary:
      'Product packaging failing to stand out in physical retail aisles or premium eCommerce listings, resulting in slow turnover and missed customer appeal.',
    solutionTitle: 'High-Contrast Packaging Architecture & Dieline Engineering',
    solutionSteps: [
      'Crafted custom dieline layouts optimized for both shelf impact and tactile unboxing experience.',
      'Specified luxury finish accents (spot UV, metallic foils, emboss textures) for premium tactile depth.',
      'Tested packaging 3D mockups against competitors to ensure immediate visual dominance on shelves.',
    ],
    businessOutcome: 'Increased customer pick-up rates and stronger shelf presence in competitive retail markets.',
    metricBadge: 'Immediate Shelf Dominance',
  },
  {
    id: 'youtube-thumbnails',
    category: 'Content & Media',
    iconName: 'Zap',
    clientProblem: 'Low YouTube Thumbnail Click-Through Rate & View Drop-off',
    problemSummary:
      'Content creators and brands putting dozens of hours into video production but getting low views due to cluttered, illegible, or low-contrast thumbnail graphics.',
    solutionTitle: 'Mobile-First YouTube Thumbnail Engineering',
    solutionSteps: [
      'Designed bold, clean 3-element compositions (Subject + Emotion + 3-word punchy hook).',
      'Applied facial lighting enhancement and cutout separation to ensure instant clarity on small mobile feeds.',
      'Optimized typography with ultra-legible styling visible at 1-inch preview scale.',
    ],
    businessOutcome: 'Boosted organic impression click-through rates from initial release, multiplying total channel views.',
    metricBadge: 'Up to 3x Organic Impressions',
  },
  {
    id: 'print-production',
    category: 'Print & Pre-Press',
    iconName: 'Printer',
    clientProblem: 'Costly Print Errors, Color Shifts & Blurry Assets',
    problemSummary:
      'Companies suffering financial losses due to print files arriving pixelated, cut off at borders, or shifting from RGB screen colors to muddy print tones.',
    solutionTitle: 'Zero-Defect Technical Pre-Press & CMYK Calibration',
    solutionSteps: [
      'Vectorized all artwork and calibrated exact CMYK / Pantone spot color profiles for uniform industrial print reproduction.',
      'Applied strict bleed tolerances (3mm-5mm), crop marks, and fold line calibrations according to printer dielines.',
      'Provided 300+ DPI high-resolution master PDF/X-1a files ready for immediate large-scale industrial press runs.',
    ],
    businessOutcome: 'Completely eliminated reprint expenses and guaranteed flawless color accuracy on physical materials.',
    metricBadge: '0% Print Defect Rate',
  },
  {
    id: 'marketing-collateral',
    category: 'Marketing Collateral',
    iconName: 'Layers',
    clientProblem: 'Outdated Sales Decks & Cluttered Marketing Materials',
    problemSummary:
      'Sales teams and service providers using dense, text-heavy PDFs and outdated brochures that bore clients and fail to convert enterprise sales leads.',
    solutionTitle: 'Clean Visual Storytelling & High-Conversion Collateral',
    solutionSteps: [
      'Re-architected complex technical data and service lists into clear, digestible infographics and visual hierarchy.',
      'Designed modern corporate brochures, product one-pagers, and sales decks tailored for executive decision-makers.',
      'Optimized lightweight digital distribution files alongside high-res print-ready formats.',
    ],
    businessOutcome: 'Armed sales teams with polished, authoritative materials that shorten client closing cycles.',
    metricBadge: 'Higher Pitch Conversion',
  },
];

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  designerName: 'Muhammad Hamid',
  professionalTitle: 'Graphic Designer & Brand Identity Designer',
  tagline: 'Sculpting distinctive brand identities and high-impact visual systems that elevate ambitious global brands.',
  heroIntro: 'Available for Select International Commissions & Brand Collaborations',
  heroHeadlineHighlight: 'Distinctive Visuals.',
  heroSubtext:
    'Partnering with founders, creative directors, and ambitious enterprises worldwide to architect timeless brand identities, shelf-commanding packaging, and high-conversion digital design systems.',
  heroCtaPrimary: 'View My Work',
  heroCtaSecondary: "Let's Work Together",
  stats: {
    projectsCompleted: '200+',
    projectsCompletedLabel: 'Projects Completed',
    happyClients: '40+',
    happyClientsLabel: 'Happy Clients',
    averageRating: '4.9/5',
    averageRatingLabel: 'Average Rating',
  },
  about: {
    headline: 'Designing with intention, precision, and international creative stature.',
    paragraph1:
      'I am Muhammad Hamid, a dedicated freelance Graphic Designer and Brand Identity Designer. With a passion for refined aesthetics and functional visual communication, I partner with forward-thinking businesses and visionary creators across North America, Europe, the Middle East, and Asia.',
    paragraph2:
      'My practice is grounded in the belief that great design is not merely decoration—it is the strategic crystallization of a brand’s unique value. Every logomark, typographic hierarchy, color palette, and marketing asset is meticulously engineered to build enduring trust and command commercial attention.',
    paragraph3:
      'Whether crafting a ground-up identity for an emerging startup, executing packaging for a luxury retail line, or designing high-retention performance creatives for digital audiences, I bring an international agency standard with the agility, focus, and dedicated partnership of an independent specialist.',
    philosophy:
      'Eliminate the superficial. Amplify the essential. Every curve, kerning choice, and millimeter of white space must serve a distinct purpose.',
    methodology: [
      {
        stepNumber: '01',
        title: 'Discovery & Strategic Direction',
        description:
          'Deep dive into your market landscape, competitive positioning, audience psychology, and brand vision to establish a bulletproof creative brief.',
      },
      {
        stepNumber: '02',
        title: 'Conceptualization & Exploration',
        description:
          'Iterative sketching, typographic studies, and visual architecture development to explore high-impact creative directions.',
      },
      {
        stepNumber: '03',
        title: 'Refinement & Polish',
        description:
          'Surgical precision in kerning, grid alignment, color calibration across print (CMYK/Pantone) and digital (RGB), and structural optimization.',
      },
      {
        stepNumber: '04',
        title: 'Production & Seamless Delivery',
        description:
          'Preparation of organized master vector files, comprehensive brand guideline documentation, and ongoing support for flawless implementation.',
      },
    ],
    coreSkills: [
      'Brand Identity Systems',
      'Logo & Wordmark Design',
      'Typography & Hierarchy',
      'Packaging & Dieline Engineering',
      'Social Media Performance Creative',
      'Editorial & Publication Layout',
      'Print Production & Pre-Press',
      'YouTube & Content Branding',
      'Vector Illustration & Iconography',
      'Art Direction & Color Architecture',
    ],
    tools: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe InDesign',
      'Figma',
      'CorelDRAW',
      'Adobe Lightroom',
      'Canva Pro',
      'Procreate',
    ],
  },
  contact: {
    headline: "Let's Work Together",
    subheadline:
      'Ready to elevate your brand identity or launch your next design project? Reach out directly via WhatsApp or Email for project availability, rate inquiries, and creative proposals.',
    whatsappNumber: '+92 322 0226494',
    whatsappRaw: '923220226494',
    whatsappMessage: 'Hello Muhammad, I’m interested in working with you on a design project.',
    email: 'khatrihamid136@gmail.com',
    emailSubject: 'Design Project Inquiry',
    availabilityStatus: 'Available for Q2/Q3 Projects',
    workingTimezone: 'Flexible International Timezones (EST / GMT / PKT)',
    note: 'Guaranteed response within 24 hours on business days.',
  },
  clientProblems: INITIAL_CLIENT_PROBLEMS,
  footerText: 'Muhammad Hamid — Graphic Designer & Brand Identity Designer',
  copyrightText: 'All rights reserved. Crafted with precision for international brands.',
};
