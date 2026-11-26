export type MediaTone = "warm" | "cool" | "mono" | "flare";
export type ApproachStep = { label: string; description: string };
export type GalleryItem = { tone: MediaTone; span: "full" | "half" | "third"; caption: string; imageSrc: string };
export type ResultStat = { value: string; label: string };
export type ProjectCategory = "Mobile" | "Web" | "SaaS" | "E-Commerce" | "Utilities" | "Fintech" | "Finance";
export type ProjectLinks = {
  live?: string;
  preview?: string;
  admin?: string;
  customerBot?: string;
  appStore?: string;
  playStore?: string;
};
export type ProjectScreenshot = { src: string; alt: string; caption: string };
export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  oneLiner: string;
  role: string;
  year: string;
  scope: string;
  deliverables: string;
  heroTone: MediaTone;
  heroImage: string;
  brief: string;
  approach: ApproachStep[];
  gallery: GalleryItem[];
  results: ResultStat[];
  credits: { role: string; name: string }[];
  featured: boolean;
  categories: ProjectCategory[];
  stack: string[];
  links: ProjectLinks;
  challenge: string;
  solution: string;
  services: string[];
  platforms: string[];
  highlights: string[];
  status?: "Live" | "Ongoing";
  hasVideoMoment?: boolean;
  heroImageQuery?: string;
};

export type PortfolioProject = {
  slug: string;
  client: string;
  title: string;
  oneLiner: string;
  projectType: string;
  heroTone: MediaTone;
  heroImage: string;
  categories: ProjectCategory[];
  stack: string[];
  links: ProjectLinks;
  screenshots?: ProjectScreenshot[];
  screenshotLayout?: "portrait" | "landscape";
  screenshotHeading?: string;
  screenshotIntro?: string;
  status?: "In development";
};

export const caseStudies: PortfolioProject[] = [
  {
    slug: "hello-captain",
    client: "Hello Captain",
    title: "Ride App for Nepal",
    oneLiner: "A customer-facing ride app launched in Nepal, built with Flutter and React for booking rides, managing trips, and discovering local destinations.",
    projectType: "Ride-Hailing / Nepal",
    heroTone: "flare",
    heroImage: "/projects/hello-captain-home.png",
    categories: ["Mobile", "Web"],
    stack: ["Flutter", "React"],
    links: {
      live: "https://hellocaptain.in",
      appStore: "https://apps.apple.com/in/app/hello-captain/id6746385821",
      playStore: "https://play.google.com/store/apps/details?id=com.hellocaptain.customer&pcampaignid=web_share",
    },
    screenshots: [
      {
        src: "/projects/hello-captain-home.png",
        alt: "Hello Captain ride app home screen with ride and car options and featured destinations in Nepal",
        caption: "Start a ride",
      },
      {
        src: "/projects/hello-captain-rides.png",
        alt: "Hello Captain ride history screen with recent trips, locations, and completion status",
        caption: "Review recent rides",
      },
      {
        src: "/projects/hello-captain-nepal-discovery.png",
        alt: "Hello Captain Nepal destination announcement featuring Upper Mustang",
        caption: "Discover Nepal",
      },
      {
        src: "/projects/hello-captain-profile.png",
        alt: "Hello Captain profile screen with wallet, recharge, withdrawal, promo, history, subscription, and support options",
        caption: "Manage your account",
      },
    ],
    screenshotHeading: "A ride experience built for Nepal.",
    screenshotIntro: "From ride history and wallet tools to local destination discovery, explore the Hello Captain customer app.",
  },
  {
    slug: "hello-captain-rider",
    client: "Hello Rider",
    title: "Hello Rider App",
    oneLiner: "A React-powered Hello Captain driver app for managing availability, active trips, order details, and ride history.",
    projectType: "Rider App / Mobility",
    heroTone: "cool",
    heroImage: "/projects/hello-captain-rider-dashboard.png",
    categories: ["Mobile"],
    stack: ["React"],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.hellocaptain.ridernew&pcampaignid=web_share",
    },
    screenshots: [
      {
        src: "/projects/hello-captain-rider-dashboard.png",
        alt: "Hello Captain rider app dashboard showing on-duty status, available rides, map, and ride status controls",
        caption: "Go on duty",
      },
      {
        src: "/projects/hello-captain-rider-trips.png",
        alt: "Hello Captain rider app showing completed rides, fares, trip distance, and dates",
        caption: "Review completed trips",
      },
      {
        src: "/projects/hello-captain-rider-order-details.png",
        alt: "Hello Captain rider app order details showing customer, pickup and drop-off locations, and trip summary",
        caption: "View trip details",
      },
      {
        src: "/projects/hello-captain-rider-login.png",
        alt: "Hello Captain rider app sign-in screen with phone number and password fields",
        caption: "Sign in securely",
      },
    ],
    screenshotHeading: "The driver side of every ride.",
    screenshotIntro: "A React rider experience for availability, trip details, and completed rides.",
  },
  {
    slug: "aone-investor-club",
    client: "AOne Investor Club",
    title: "Property Investment App",
    oneLiner: "A mobile property-investment experience for browsing listings, tracking a wallet, and reviewing investment details.",
    projectType: "Mobile / Property Investment",
    heroTone: "cool",
    heroImage: "/projects/aone-investor-club-properties.png",
    categories: ["Mobile", "Fintech"],
    stack: ["Flutter", "PHP"],
    links: {
      live: "https://digitalstoreaone.com",
      playStore: "https://play.google.com/store/apps/details?id=com.aone.app&pcampaignid=web_share",
    },
    screenshots: [
      {
        src: "/projects/aone-investor-club-properties.png",
        alt: "AOne Investors Club property listings screen with property search, filters, and investment cards",
        caption: "Browse properties",
      },
      {
        src: "/projects/aone-investor-club-wallet.png",
        alt: "AOne Investors Club wallet screen showing account balance and investment actions",
        caption: "Track your wallet",
      },
      {
        src: "/projects/aone-investor-club-investment.png",
        alt: "AOne Investors Club property investment detail screen with project, share, and installment details",
        caption: "Review investment details",
      },
      {
        src: "/projects/aone-investor-club-splash.png",
        alt: "AOne Investors Club app splash screen and logo",
        caption: "AOne Investors Club",
      },
    ],
    screenshotHeading: "Property investment, at a glance.",
    screenshotIntro: "Explore property listings, wallet tools, and investment details in the AOne Investors Club app.",
  },
  {
    slug: "hello-merchant",
    client: "Hello Merchant",
    title: "Hello Merchant",
    oneLiner: "A merchant-facing Hello Captain app for presenting service offerings, choosing pickup locations, and managing wallet and account tools.",
    projectType: "Merchant App / Services",
    heroTone: "warm",
    heroImage: "/projects/hello-merchant-home.png",
    categories: ["Mobile"],
    stack: [],
    links: {},
    screenshots: [
      {
        src: "/projects/hello-merchant-home.png",
        alt: "Hello Merchant home screen showing ride, salon car, send goods, truck, car rental, and other services",
        caption: "Present your services",
      },
      {
        src: "/projects/hello-merchant-pickup.png",
        alt: "Hello Merchant pickup screen with a map and delivery service location controls",
        caption: "Choose pickup locations",
      },
      {
        src: "/projects/hello-merchant-profile.png",
        alt: "Hello Merchant profile screen with wallet actions, account settings, privacy, and service controls",
        caption: "Manage your account",
      },
    ],
    screenshotHeading: "Services, ready to be discovered.",
    screenshotIntro: "A closer look at Hello Merchant service listings, pickup locations, and account tools.",
  },
  {
    slug: "organic-hub",
    client: "Organic Hub",
    title: "Organic Commerce",
    oneLiner: "A connected organic shopping experience across the Organic Hub website and Flutter mobile app.",
    projectType: "Website + Mobile App",
    heroTone: "warm",
    heroImage: "/projects/organic-hub-home.png",
    categories: ["Mobile", "E-Commerce"],
    stack: ["Flutter", "PHP", "SQL", "E-commerce"],
    links: {
      live: "https://organichub.company",
      playStore: "https://play.google.com/store/apps/details?id=com.arganicz.userapps&pcampaignid=web_share",
    },
    screenshots: [
      {
        src: "/projects/organic-hub-home.png",
        alt: "Organic Hub mobile app home screen with product search, categories, stores, and featured products",
        caption: "Discover the shop",
      },
      {
        src: "/projects/organic-hub-account.png",
        alt: "Organic Hub account screen with profile, offers, cart, order tracking, addresses, and settings",
        caption: "Manage your account",
      },
      {
        src: "/projects/organic-hub-latest-products.png",
        alt: "Organic Hub latest products screen with organic grocery product cards",
        caption: "Explore new products",
      },
      {
        src: "/projects/organic-hub-home-alt.png",
        alt: "Alternate Organic Hub home screen promotion for organic shopping",
        caption: "Shop organic",
      },
    ],
    screenshotHeading: "Everyday organic shopping.",
    screenshotIntro: "Explore the home, account, and latest products screens from the Organic Hub app.",
  },
  {
    slug: "aurum",
    client: "Aurum",
    title: "Luxury D2C Storefront",
    oneLiner: "A direct-to-consumer storefront for fragrance discovery and online shopping.",
    projectType: "Web / E-commerce",
    heroTone: "mono",
    heroImage: "/projects/aurum.svg",
    categories: ["Web", "E-Commerce"],
    stack: ["React", "Vite", "E-commerce"],
    links: { live: "https://aurumofficial.in" },
  },
  {
    slug: "yojana-connect-mitra",
    client: "YojanaMitra",
    title: "Scheme Eligibility Platform",
    oneLiner: "A rule-based scheme discovery website that helps people check eligibility, understand benefits, and reach official application portals.",
    projectType: "Government Benefits / Web App",
    heroTone: "cool",
    heroImage: "/projects/yojana-mitra-home.png",
    categories: ["Web", "SaaS"],
    stack: ["React", "Vite"],
    links: { live: "https://yojanamitra.info" },
    screenshots: [
      {
        src: "/projects/yojana-mitra-home.png",
        alt: "YojanaMitra scheme eligibility homepage with a personalized eligibility call to action",
        caption: "Check scheme eligibility",
      },
      {
        src: "/projects/yojana-mitra-about.png",
        alt: "YojanaMitra about page explaining its government benefits discovery platform",
        caption: "Make benefits easier to discover",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "Find the right scheme for you.",
    screenshotIntro: "A clearer path from eligibility questions to benefit information and official government portals.",
  },
  {
    slug: "klmt-media",
    client: "KLMT Media",
    title: "Marketing Agency Website",
    oneLiner: "The KLMT Media agency website presenting creative, media, and marketing services alongside campaign and event work.",
    projectType: "Web / Media",
    heroTone: "mono",
    heroImage: "/projects/klmt-media-home.png",
    categories: ["Web"],
    stack: ["React", "Vite", "Responsive Web"],
    links: {
      live: "https://klmtmedia.in",
      preview: "https://klmtmedia.vercel.app",
    },
    screenshots: [
      {
        src: "/projects/klmt-media-home.png",
        alt: "KLMT Media marketing agency homepage with a cinematic Making Brands Unmissable headline",
        caption: "Make brands unmissable",
      },
      {
        src: "/projects/klmt-media-work.png",
        alt: "KLMT Media creative agency work page featuring event, media, and promotion projects",
        caption: "Campaigns and events",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "Creative work, made visible.",
    screenshotIntro: "Explore KLMT Media’s agency homepage and selected event, media, and promotion work.",
  },
  {
    slug: "aurumofficial-pdf-tools",
    client: "Growviaa",
    title: "PDF Toolkit",
    oneLiner: "A React-based browser workspace with 18 PDF tools for converting, compressing, editing, organizing, and protecting documents.",
    projectType: "Web / Utility",
    heroTone: "cool",
    heroImage: "/projects/pdf-toolkit-home.png",
    categories: ["Web", "Utilities"],
    stack: ["React"],
    links: { live: "https://aurum-pdf-toolkit.vercel.app/" },
    screenshots: [
      {
        src: "/projects/pdf-toolkit-home.png",
        alt: "PDF Toolkit homepage with a search field and popular tools for working with PDF documents",
        caption: "Find the right PDF tool",
      },
      {
        src: "/projects/pdf-toolkit-tools.png",
        alt: "PDF Toolkit tool grid showing merge, compress, PDF to Word, PDF to JPG, JPG to PDF, and OCR options",
        caption: "Everyday document tools",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "Everything you need to work with PDFs.",
    screenshotIntro: "A simple browser workspace for common document tasks, from merging and compression to conversion and OCR.",
  },
  {
    slug: "gym-management-system",
    client: "Cuboid Fitness",
    title: "Gym Management SaaS",
    oneLiner: "An independent gym management SaaS pairing an operations dashboard for member management with a conversational customer registration assistant.",
    projectType: "Fitness Operations / SaaS",
    heroTone: "mono",
    heroImage: "/projects/cuboid-fitness-dashboard.png",
    categories: ["SaaS", "Utilities"],
    stack: ["React"],
    links: {
      admin: "https://cuboid-fitness-backend.vercel.app/",
      customerBot: "https://customer-bot-sigma.vercel.app/",
    },
    screenshots: [
      {
        src: "/projects/cuboid-fitness-dashboard.png",
        alt: "Cuboid Fitness admin dashboard with member, revenue, plan, and operations panels",
        caption: "Gym operations dashboard",
      },
      {
        src: "/projects/cuboid-fitness-customer-bot.png",
        alt: "Cuboid Fitness customer chatbot guiding a new member through registration",
        caption: "Conversational registration",
      },
      {
        src: "/projects/cuboid-fitness-admin-login.png",
        alt: "Cuboid Fitness administrator sign-in screen",
        caption: "Administrator access",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "One platform for gym teams and members.",
    screenshotIntro: "Explore the gym operations dashboard, administrator access, and conversational customer signup.",
  },
  {
    slug: "cuboid-fitness-website",
    client: "Cuboid Fitness",
    title: "Cuboid Fitness Website",
    oneLiner: "A public gym website presenting training programs, exercise guidance, membership plans, and customer registration support.",
    projectType: "Fitness / Website",
    heroTone: "mono",
    heroImage: "/projects/cuboid-fitness-website-home.png",
    categories: ["Web"],
    stack: ["React"],
    links: {
      live: "https://cuboid-fitness-website.vercel.app/",
    },
    screenshots: [
      {
        src: "/projects/cuboid-fitness-website-home.png",
        alt: "Cuboid Fitness public website homepage with membership, exercise, gallery, and registration navigation",
        caption: "The public fitness website",
      },
      {
        src: "/projects/cuboid-fitness-website-about.png",
        alt: "Cuboid Fitness website about section describing training programs and member support",
        caption: "A gym built for progress",
      },
      {
        src: "/projects/cuboid-fitness-website-chatbot.png",
        alt: "Cuboid Fitness website chatbot with membership, registration, exercise, timing, and contact options",
        caption: "Get help from the fitness bot",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "Train, build, transform.",
    screenshotIntro: "Explore the public-facing Cuboid Fitness website and its customer support chatbot.",
  },
  {
    slug: "growviaa-tattoo",
    client: "Growviaa Tattoo",
    title: "Growviaa Tattoo Studio",
    oneLiner: "A bold studio website showcasing custom tattoo work, style collections, and an easy path to booking a personal consultation.",
    projectType: "Tattoo Studio / Website",
    heroTone: "mono",
    heroImage: "/projects/growviaa-tattoo-home.png",
    categories: ["Web"],
    stack: ["React"],
    links: {
      live: "https://yoursdemo.vercel.app/",
    },
    screenshots: [
      {
        src: "/projects/growviaa-tattoo-home.png",
        alt: "Growviaa Tattoo Studio homepage with studio introduction, tattoo artwork, and booking links",
        caption: "Distinctive ink, made personal",
      },
      {
        src: "/projects/growviaa-tattoo-gallery.png",
        alt: "Growviaa Tattoo gallery page with tattoo style filters and artwork cards",
        caption: "Explore the tattoo gallery",
      },
      {
        src: "/projects/growviaa-tattoo-offer.png",
        alt: "Growviaa Tattoo first-visit offer modal with a consultation booking call to action",
        caption: "A welcome offer for first-time clients",
      },
      {
        src: "/projects/growviaa-tattoo-contact.png",
        alt: "Growviaa Tattoo contact page with a project inquiry form and studio contact options",
        caption: "Start a project inquiry",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "Your story, in ink.",
    screenshotIntro: "Explore the studio homepage, tattoo gallery, and first-visit consultation offer.",
  },
  {
    slug: "tixhab",
    client: "TixHab",
    title: "TixHab Booking Platform",
    oneLiner: "A React event marketplace for discovering concerts, comedy, sports, workshops, and cultural events, with ticket booking and organizer tools.",
    projectType: "Events / Booking Platform",
    heroTone: "flare",
    heroImage: "/projects/tixhab-home.png",
    categories: ["Web", "SaaS"],
    stack: ["React"],
    links: {
      live: "https://tixhab.com/",
    },
    screenshots: [
      {
        src: "/projects/tixhab-home.png",
        alt: "TixHab event booking homepage with event search, categories, and event discovery",
        caption: "Discover events near you",
      },
      {
        src: "/projects/tixhab-events.png",
        alt: "TixHab events page showing an event listing with date, venue, ticket price, and booking action",
        caption: "Explore events and book tickets",
      },
      {
        src: "/projects/tixhab-categories.png",
        alt: "TixHab category discovery page with event types and a call to action for organizers",
        caption: "Categories for fans and organizers",
      },
    ],
    screenshotLayout: "landscape",
    screenshotHeading: "Find your next live experience.",
    screenshotIntro: "A booking platform for discovering events, finding tickets, and helping organizers reach their audience.",
  },
  {
    slug: "organic-hub-financial-strategy",
    client: "Organic Hub",
    title: "Organic Hub Financial Growth",
    oneLiner: "Led financial planning, KPI design, and performance tracking to support Organic Hub's growth to a one-million sales milestone.",
    projectType: "Financial Strategy / E-Commerce",
    heroTone: "warm",
    heroImage: "/projects/organic-hub-home.png",
    categories: ["Finance"],
    stack: [],
    links: {
      live: "https://organichub.company",
      playStore: "https://play.google.com/store/apps/details?id=com.arganicz.userapps&pcampaignid=web_share",
    },
    screenshots: [
      {
        src: "/projects/organic-hub-home.png",
        alt: "Organic Hub shopping app homepage with product categories and featured products",
        caption: "The commerce experience behind the growth",
      },
      {
        src: "/projects/organic-hub-latest-products.png",
        alt: "Organic Hub latest products screen with organic grocery product cards",
        caption: "A growing product catalog",
      },
      {
        src: "/projects/organic-hub-account.png",
        alt: "Organic Hub account screen with order tracking, addresses, offers, and account settings",
        caption: "Customer and order operations",
      },
    ],
    screenshotLayout: "portrait",
    screenshotHeading: "Planning growth with measurable KPIs.",
    screenshotIntro: "Financial planning and KPI tracking supported Organic Hub's growth to a one-million sales milestone.",
  },
  {
    slug: "hello-captain-financial-strategy",
    client: "Hello Captain",
    title: "Hello Captain Financial Operations",
    oneLiner: "End-to-end planning, cross-functional collaboration, KPI alignment, and financial management for a ride-hailing platform launched in Nepal.",
    projectType: "Financial Strategy / Mobility",
    heroTone: "flare",
    heroImage: "/projects/hello-captain-home.png",
    categories: ["Finance"],
    stack: [],
    links: {
      live: "https://hellocaptain.in",
      appStore: "https://apps.apple.com/in/app/hello-captain/id6746385821",
      playStore: "https://play.google.com/store/apps/details?id=com.hellocaptain.customer&pcampaignid=web_share",
    },
    screenshots: [
      {
        src: "/projects/hello-captain-home.png",
        alt: "Hello Captain customer app home screen with ride and car options and featured destinations in Nepal",
        caption: "A mobility product planned for launch",
      },
      {
        src: "/projects/hello-captain-rides.png",
        alt: "Hello Captain ride history screen with recent trips, locations, and completion status",
        caption: "Trip activity and operations",
      },
      {
        src: "/projects/hello-captain-profile.png",
        alt: "Hello Captain profile screen with wallet, recharge, withdrawal, promo, history, subscription, and support options",
        caption: "Wallet and financial features",
      },
    ],
    screenshotLayout: "portrait",
    screenshotHeading: "A coordinated plan for sustainable mobility.",
    screenshotIntro: "Planning, collaboration, KPI alignment, and financial management across the Hello Captain launch.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}

export function getAdjacentCaseStudy(slug: string) {
  const index = caseStudies.findIndex((project) => project.slug === slug);
  if (index < 0 || caseStudies.length < 2) return undefined;
  return caseStudies[(index + 1) % caseStudies.length];
}
