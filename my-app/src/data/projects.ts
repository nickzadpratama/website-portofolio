import type { Project } from "@/types";

export const projects: readonly Project[] = [
  {
    id: "ecommerce-nextjs",
    title: "E-commerce Product Web Application",
    period: "Oct 2026",
    description: "Responsive e-commerce product management web application.",
    imageUrl: "/images/ecommerce.png",
    liveUrl: "https://ecommerce-nickzad.vercel.app/",
    highlights: [
      "Built an interactive front-end interface using Next.js and TypeScript, ensuring optimized routing and dynamic product rendering.",
      "Architected a scalable backend with MongoDB and implemented secure navigation and authentication flows for user access control.",
    ],
    techStack: [
      { name: "TypeScript" },
      { name: "Next.js" },
      { name: "MongoDB" },
    ],
    links: [
      { label: "Live Demo", href: "https://ecommerce-nickzad.vercel.app/" },
      { label: "GitHub", href: "https://github.com/nickzadpratama/ecommerce-nickzad" },
    ],
  },
  {
    id: "instagroom-mobile",
    title: "Instagroom - Cross-Platform Mobile App",
    period: "Sep 2026",
    description: "Cross-platform social media application for Android and iOS.",
    imageUrl: "/images/ig.png",
    liveUrl:
      "https://expo.dev/accounts/nickzad/projects/instagram/builds/a9fac095-cf3e-4ce6-aedd-a938038f379b",
    highlights: [
      "Developed React Native screens for uploading and browsing photo posts, searching users, and interacting through likes and follows.",
      "Implemented Redis caching to accelerate data retrieval via GraphQL API, significantly reducing feed load times.",
    ],
    techStack: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "Node.js" },
      { name: "GraphQL" },
      { name: "Apollo Client" },
      { name: "MongoDB" },
      { name: "Redis" },
    ],
    links: [
      { label: "Expo EAS Build", href: "https://expo.dev/accounts/nickzad/projects/instagram/builds/a9fac095-cf3e-4ce6-aedd-a938038f379b" },
      { label: "GitHub", href: "https://github.com/nickzadpratama/Instagroom-Mobile-App" },
    ],
  },
  {
    id: "football-profile",
    title: "Football Profile - Web App with AI Integration",
    period: "Sep 2026",
    description: "Indonesian football club profile web application.",
    imageUrl: "/images/football.png",
    liveUrl: "https://indonesian-football-profile.vercel.app/",
    highlights: [
      "Built reusable React-based views to present and organize Indonesian football club profiles in a consistent, modern interface.",
      "Developed a Node.js and Express.js backend and integrated a Gemini AI agent and OAuth 2.0 to support AI-assisted features and secure authentication.",
    ],
    techStack: [
      { name: "React" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Gemini AI" },
      { name: "OAuth 2.0" },
    ],
    links: [
      { label: "Live Demo", href: "https://indonesian-football-profile.vercel.app/" },
      { label: "GitHub", href: "https://github.com/nickzadpratama/indonesian-football-profile-ai" },
    ],
  },
  {
    id: "papikos-cms",
    title: "Papikos - Full Stack Boarding-House CMS",
    period: "Aug 2026",
    description:
      "Boarding-house management platform with CMS and public-facing web applications.",
    imageUrl: "/images/public.png",
    liveUrl: "https://papikos-public.vercel.app/",
    highlights: [
      "Developed dynamic React interfaces and an Express.js backend for managing and browsing listings, including advanced search, sorting, and filtering.",
      "Engineered structured relational schemas in PostgreSQL and integrated Multer for file uploads within a robust MVC architecture.",
    ],
    techStack: [
      { name: "React" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "PostgreSQL" },
      { name: "Multer" },
    ],
    links: [
      { label: "CMS", href: "https://papikos-cms.vercel.app/" },
      { label: "Public", href: "https://papikos-public.vercel.app/" },
      { label: "GitHub", href: "https://github.com/nickzadpratama/Papikos-Room-Rent" },
    ],
  },
];
