export type ServiceGroup = {
  id: string;
  number: string;
  title: string;
  services: string[];
  note?: string;
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "website-web-development",
    number: "01",
    title: "Website & Web Development",
    services: ["Website Development", "Web Application Development", "E-commerce Platform Development"],
  },
  {
    id: "mobile-application-development",
    number: "02",
    title: "Mobile Application Development",
    services: ["Android & iOS Application Development", "Flutter Application Development"],
  },
  {
    id: "software-saas-development",
    number: "03",
    title: "Software & SaaS Development",
    services: [
      "Custom Software Development",
      "SaaS Product Development",
      "Enterprise Software Solutions",
      "ERP & CRM Development",
      "Software Maintenance & Support",
    ],
  },
  {
    id: "backend-technology",
    number: "04",
    title: "Backend & Technology",
    services: [
      "Backend & API Development",
      "Database Architecture",
      "Cloud Infrastructure & Deployment",
      "Software Integration",
    ],
  },
  {
    id: "ai-automation",
    number: "05",
    title: "AI & Automation",
    services: ["AI & Machine Learning Solutions", "Business Automation Software"],
  },
  {
    id: "business-consulting",
    number: "06",
    title: "Business Consulting",
    services: [
      "Business Strategy & Planning",
      "Startup Consulting",
      "Business Model Development",
      "Market Research",
      "Business Feasibility Analysis",
      "Revenue Model Development",
      "Business Process Optimization",
      "Operational Consulting",
      "Digital Transformation Strategy",
      "Business Expansion Planning",
      "Project Management Consulting",
      "Technology Adoption Consulting",
      "Business Performance Analysis",
    ],
  },
  {
    id: "financial-consulting",
    number: "07",
    title: "Financial Consulting",
    services: [
      "Financial Planning & Analysis",
      "Business Budgeting",
      "Cash Flow Management",
      "Financial Forecasting",
      "Cost Optimization",
      "Revenue & Profitability Analysis",
      "Business Financial Modeling",
      "Startup Financial Planning",
      "Financial Reporting Systems",
      "Management Reporting",
      "Financial Performance Dashboards",
      "Financial Process Automation",
      "Investment Readiness Support",
      "Financial Scenario Planning",
    ],
    note:
      "Financial services are provided within applicable professional and regulatory boundaries. BONDTECH does not claim regulated investment, tax, audit, or accounting qualifications without authorization.",
  },
  {
    id: "ui-ux-product-design",
    number: "08",
    title: "UI/UX & Product Design",
    services: [
      "UI/UX & Product Design",
      "UI/UX Design",
      "Product Strategy",
      "Software Architecture",
      "Technical Consulting",
      "Application Prototyping",
      "Design Systems",
      "Quality Assurance",
      "Application Testing",
      "Product Maintenance",
    ],
  },
  {
    id: "digital-transformation",
    number: "09",
    title: "Digital Transformation",
    services: [
      "Legacy System Modernization",
      "Business Process Automation",
      "Workflow Automation",
      "Cloud Migration",
      "Enterprise System Integration",
      "Digital Infrastructure",
      "Data Analytics Solutions",
      "AI-Powered Business Workflows",
      "Technology Consulting",
      "Application Modernization",
    ],
  },
];
