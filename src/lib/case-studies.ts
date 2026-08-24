export type MediaTone = "warm" | "cool" | "mono" | "flare";
export type ApproachStep = { label: string; description: string };
export type GalleryItem = { tone: MediaTone; span: "full" | "half" | "third"; caption: string; imageSrc: string };
export type ResultStat = { value: string; label: string };
export type ProjectCategory = "Mobile" | "Web" | "SaaS" | "E-Commerce" | "Utilities" | "Fintech";
export type ProjectLinks = { live?: string; appStore?: string; playStore?: string };
export type CaseStudy = {
  slug: string; client: string; title: string; oneLiner: string; role: string; year: string;
  scope: string; deliverables: string; heroTone: MediaTone; heroImage: string; brief: string;
  approach: ApproachStep[]; gallery: GalleryItem[]; results: ResultStat[]; credits: { role: string; name: string }[];
  featured: boolean; categories: ProjectCategory[]; stack: string[]; links: ProjectLinks;
  challenge: string; solution: string; services: string[]; platforms: string[]; highlights: string[]; status?: "Live" | "Ongoing"; hasVideoMoment?: boolean; heroImageQuery?: string;
};

const commonApproach: ApproachStep[] = [
  { label: "Discover", description: "Business goals, users, constraints and the outcome the product must create." },
  { label: "Architect", description: "Product flows, APIs, data models and technical foundations before implementation scales." },
  { label: "Engineer", description: "Production-ready interfaces, mobile apps, backend services and integrations." },
  { label: "Launch & scale", description: "Deploy, measure, improve and extend the product with an ongoing engineering partner." },
];
const gallery = (slug: string): GalleryItem[] => [
  { tone: "flare", span: "full", caption: "Product experience", imageSrc: `/projects/${slug}-1.svg` },
  { tone: "mono", span: "half", caption: "Interface direction", imageSrc: `/projects/${slug}-2.svg` },
  { tone: "cool", span: "half", caption: "Engineering layer", imageSrc: `/projects/${slug}-3.svg` },
];

export const caseStudies: CaseStudy[] = [
  {
    slug:"hello-captain", client:"Hello Captain", title:"A complete mobility ecosystem across customer, rider and merchant experiences",
    oneLiner:"A multi-platform ride-hailing and local-commerce ecosystem connecting customers, drivers and merchants.",
    role:"Technology Partner / Mobile / Product", year:"2025–26", scope:"Customer app, rider app, merchant platform, admin systems",
    deliverables:"Flutter customer ecosystem, React Native rider app, native merchant app, connected APIs",
    heroTone:"flare", heroImage:"https://cdn.dribbble.com/userupload/46043673/file/feb38b2dd987ef7a9698252c1447c6ce.png?resize=2400x1800&vertical=center",
    brief:"Growviaa engineered connected product experiences for Hello Captain, spanning customer bookings, driver operations and merchant workflows.",
    approach:commonApproach, gallery:gallery("hello-captain"),
    results:[{value:"3+",label:"Connected product experiences"},{value:"iOS + Android",label:"Multi-platform delivery"},{value:"Ride + commerce",label:"Operational ecosystem"}],
    credits:[{role:"Technology Partner",name:"Growviaa"},{role:"Product",name:"Hello Captain"}], featured:true,
    categories:["Mobile","Web"], stack:["Flutter","React Native","Java","Kotlin","Maps","Payments"],
    links:{live:"https://hellocaptain.in",appStore:"https://apps.apple.com/in/app/hello-captain/id6746385821",playStore:"https://play.google.com/store/apps/details?id=com.hellocaptain.customer"},
    challenge:"The product needed multiple user roles and operational flows to work as one ecosystem: customers book, riders accept and complete jobs, and merchants manage their own activity.",
    solution:"Growviaa approached the platform as a connected product system rather than isolated apps, engineering the customer experience in Flutter, the rider experience in React Native and the merchant layer with native Android technologies.",
    services:["Product engineering","Mobile application development","API integration","Maps & location workflows","Payments & operational flows"],
    platforms:["Customer iOS","Customer Android","Rider iOS","Rider Android","Merchant Android","Web"],
    highlights:["Ride booking and trip workflows","Driver-side request and earnings workflows","Merchant operations","Connected platform architecture"],
    status:"Live"
  },
  {
    slug:"organic-hub", client:"Organic Hub", title:"A scalable multi-vendor commerce ecosystem for organic products",
    oneLiner:"A Flutter-powered commerce experience designed around product discovery, checkout and delivery.",
    role:"Technology Partner / Mobile / E-Commerce", year:"2025–26", scope:"Marketplace, mobile commerce, vendor and customer workflows",
    deliverables:"Flutter application, commerce experience, product and checkout flows",
    heroTone:"warm", heroImage:"/projects/organic-hub.svg", brief:"Organic Hub brings organic tea and wellness products into a focused digital shopping experience.",
    approach:commonApproach, gallery:gallery("organic-hub"),
    results:[{value:"Flutter",label:"Cross-platform mobile"},{value:"Multi-vendor",label:"Commerce architecture"},{value:"End-to-end",label:"Browse to delivery"}],
    credits:[{role:"Technology Partner",name:"Growviaa"}], featured:false, categories:["Mobile","E-Commerce"], stack:["Flutter","E-Commerce","Payments"],
    links:{live:"https://organichub.company"},
    challenge:"Create a simple shopping journey while supporting a broad catalog, product discovery and delivery expectations.",
    solution:"Growviaa built a mobile-first commerce foundation focused on discoverability, product presentation, checkout and operational handoff.",
    services:["Mobile development","E-commerce engineering","Product UX","Checkout integration","Performance optimization"],
    platforms:["Android","iOS","Web"], highlights:["Organic product discovery","Curated categories","Smooth shopping journey","Delivery-oriented experience"], status:"Live"
  },
  {
    slug:"aurum", client:"Aurum Fragrances", title:"A luxury D2C storefront engineered for fast product drops",
    oneLiner:"A premium commerce experience balancing luxury visual language with conversion-focused product journeys.",
    role:"Technology Partner / Web / E-Commerce", year:"2025–26", scope:"D2C storefront, product experience, checkout and promotional flows",
    deliverables:"Responsive storefront, product pages, promotional commerce flows",
    heroTone:"mono", heroImage:"/projects/aurum.svg", brief:"Aurum's digital storefront is designed to make premium fragrance discovery feel fast, focused and conversion-ready.",
    approach:commonApproach, gallery:gallery("aurum"),
    results:[{value:"D2C",label:"Direct-to-consumer platform"},{value:"Fast",label:"Checkout-first experience"},{value:"Premium",label:"Luxury product presentation"}],
    credits:[{role:"Technology Partner",name:"Growviaa"}], featured:false, categories:["Web","E-Commerce"], stack:["React","Vite","E-Commerce","Payments"],
    links:{live:"https://aurumofficial.in"},
    challenge:"Premium brands need high visual impact without sacrificing speed, clarity or purchase flow.",
    solution:"Growviaa shaped the storefront around product storytelling, fast navigation and focused checkout journeys.",
    services:["Web development","E-commerce","Responsive UX","Performance","Conversion flows"],
    platforms:["Web","Mobile Web"], highlights:["Luxury product presentation","Promotional drops","Responsive storefront","Checkout-focused UX"], status:"Live"
  },
  {
    slug:"yojana-connect-mitra", client:"Yojana Connect Mitra", title:"A citizen platform bringing 150+ government services into one digital journey",
    oneLiner:"Citizen-facing e-governance with a dedicated enterprise administration layer.",
    role:"Technology Partner / Web / SaaS", year:"2025–26", scope:"Citizen portal, digital forms, service discovery and enterprise admin",
    deliverables:"Citizen platform, admin SaaS, document and application workflows",
    heroTone:"cool", heroImage:"/projects/yojana-connect-mitra.svg", brief:"YCM helps citizens discover government schemes, certificates, scholarships, jobs and welfare services through a structured digital service platform.",
    approach:commonApproach, gallery:gallery("yojana-connect-mitra"),
    results:[{value:"150+",label:"Government services surfaced"},{value:"10K+",label:"Applications assisted — public site figure"},{value:"Citizen + Admin",label:"Two-sided platform"}],
    credits:[{role:"Technology Partner",name:"Growviaa"}], featured:true, categories:["Web","SaaS"], stack:["React","Node.js","MongoDB","SaaS","Admin"],
    links:{live:"https://yojanaconnectmitra.com"},
    challenge:"Make a large and varied set of public services easier to find and act on while giving operations a controlled administration layer.",
    solution:"Growviaa structured the experience around service discovery, digital forms, account access and enterprise operations.",
    services:["SaaS engineering","Web platform","Admin dashboard","Digital workflows","Document systems"],
    platforms:["Citizen Web","Enterprise Admin","Mobile Responsive"], highlights:["150+ service catalogue","Search and service discovery","Citizen account journey","Enterprise administration"], status:"Live"
  },
  {
    slug:"klmt-media", client:"KLMT Media", title:"A high-performance digital media platform built for publishing",
    oneLiner:"A modern React + Vite media experience focused on speed and content discovery.",
    role:"Technology Partner / Web", year:"2025–26", scope:"Media portal, responsive frontend and publishing experience",
    deliverables:"React + Vite platform, responsive media UI",
    heroTone:"warm", heroImage:"/projects/klmt-media.svg", brief:"KLMT Media is a responsive digital media portal engineered around fast content access and a modern reading experience.",
    approach:commonApproach, gallery:gallery("klmt-media"),
    results:[{value:"React",label:"Frontend architecture"},{value:"Vite",label:"Fast build pipeline"},{value:"Responsive",label:"Multi-device experience"}],
    credits:[{role:"Technology Partner",name:"Growviaa"}], featured:false, categories:["Web"], stack:["React","Vite","Responsive Web"],
    links:{live:"https://klmtmedia.in"}, challenge:"Deliver a modern media experience that stays fast across devices and keeps content discovery clear.",
    solution:"Growviaa used a modern frontend stack and responsive information architecture to keep the portal quick and readable.",
    services:["Frontend engineering","Responsive design implementation","Performance","Content UI"], platforms:["Desktop Web","Tablet","Mobile Web"],
    highlights:["Responsive publishing UI","Fast frontend architecture","Content discovery","Mobile-first layout"], status:"Live"
  },
  {
    slug:"gv-developer-cloud", client:"Aurumofficial.shop", title:"Aurumofficial.shop",
    oneLiner:"A polished digital commerce experience engineered for premium product discovery and conversion.",
    role:"Technology Partner / Utilities / Cloud", year:"2025–26", scope:"D2C storefront, product experience and utility workflows",
    deliverables:"Responsive storefront, product journeys and conversion-focused commerce flows",
    heroTone:"flare", heroImage:"/projects/gv-developer-cloud.svg", brief:"Aurumofficial.shop is a focused digital commerce experience supported by Growviaa engineering and utility workflows.",
    approach:commonApproach, gallery:gallery("gv-developer-cloud"),
    results:[{value:"D2C",label:"Commerce experience"},{value:"Fast",label:"Product discovery"},{value:"Premium",label:"Digital storefront"}],
    credits:[{role:"Technology Partner",name:"Growviaa"}], featured:false, categories:["Utilities","Web"], stack:["Node.js","Serverless","PDF Engine"],
    links:{live:"https://aurumofficial.shop"}, challenge:"Make technical document conversion accessible without making users navigate a complicated workflow.",
    solution:"Growviaa packaged conversion utilities behind a simple web interface with cloud-backed processing.",
    services:["Utility software","Serverless engineering","PDF processing","Web UX"], platforms:["Browser","Server-side Cloud"],
    highlights:["PDF conversion tools","Developer utility workflows","Cloud processing","Simple interface"], status:"Live"
  },
  {
    slug:"aone-investor-club", client:"Digital Store AOne / AOne Investor Club", title:"A mobile-first investment management and financial tracking experience",
    oneLiner:"iOS and Android product experiences built around investment visibility and tracking.",
    role:"Technology Partner / Mobile / Fintech", year:"2025–26", scope:"Investment tracking, mobile UX and financial workflows",
    deliverables:"Mobile product experience for investment management and tracking",
    heroTone:"cool", heroImage:"https://cdn.dribbble.com/userupload/47163601/file/5fba138d81a6851689a571d1a79a11aa.png?resize=752x&vertical=center", brief:"AOne Investor Club is a mobile financial tracking experience designed around access to investment information.",
    approach:commonApproach, gallery:gallery("aone-investor-club"),
    results:[{value:"iOS + Android",label:"Mobile channels"},{value:"Fintech",label:"Investment workflows"},{value:"Mobile-first",label:"On-the-go access"}],
    credits:[{role:"Technology Partner",name:"Growviaa"}], featured:false, categories:["Mobile","Fintech"], stack:["Flutter","iOS","Android","Fintech"],
    links:{live:"https://digitalstoreaone.com"}, challenge:"Make financial information accessible and usable from mobile devices while keeping the experience structured.",
    solution:"Growviaa focused the mobile product around clear information hierarchy, tracking workflows and platform-ready delivery.",
    services:["Mobile development","Fintech product engineering","Responsive backend integration"], platforms:["iOS","Android","Web"],
    highlights:["Investment tracking","Mobile-first dashboards","Financial information flows"], status:"Live"
  },
  {
    slug:"gym-management-system", client:"Growviaa Product Lab", title:"A full-stack gym management SaaS — currently in development",
    oneLiner:"Memberships, recurring billing and biometric access workflows brought into one operational platform.",
    role:"Product Lab / SaaS / Full-Stack", year:"Ongoing", scope:"Memberships, billing, admin operations and biometric access",
    deliverables:"SaaS engine, admin dashboard, subscription lifecycle and biometric integration",
    heroTone:"mono", heroImage:"/projects/gym-management-system.svg", brief:"This is an active Growviaa product pipeline: a gym operations SaaS designed to automate member lifecycle, recurring billing and access control.",
    approach:commonApproach, gallery:gallery("gym-management-system"),
    results:[{value:"ONGOING",label:"Active product pipeline"},{value:"SaaS",label:"Multi-tenant direction"},{value:"Biometric",label:"Access integration"}],
    credits:[{role:"Product Engineering",name:"Growviaa"}], featured:false, categories:["SaaS","Utilities"], stack:["Node.js","MongoDB","SaaS","Biometric","Billing"],
    links:{}, challenge:"Gyms often manage memberships, renewals, payments and access across disconnected processes.",
    solution:"Growviaa is building a unified SaaS layer for member profiles, subscriptions, billing status, admin operations and biometric access logs.",
    services:["SaaS product engineering","Subscription billing","Admin dashboard","Biometric integration","Database architecture"],
    platforms:["Web Admin","Member Operations","Biometric Access"], highlights:["Membership lifecycle","Recurring billing","Admin operations","Biometric access logs"], status:"Ongoing"
  }
];

export function getCaseStudy(slug:string){ return caseStudies.find(c=>c.slug===slug); }
export function getAdjacentCaseStudy(slug:string){ const i=caseStudies.findIndex(c=>c.slug===slug); return caseStudies[(i+1+caseStudies.length)%caseStudies.length]; }
