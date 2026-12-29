import type { Project } from "@/types";

export const projects: readonly Project[] = [
  {
    id: "ecommerce-nextjs",
    title: "E-commerce Platform",
    description:
      "Aplikasi web e-commerce responsif untuk manajemen produk, dengan navigasi dan autentikasi pengguna.",
    imageUrl: "/images/ecommerce.png",
    liveUrl: "https://ecommerce-nickzad.vercel.app/",
    techStack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "MongoDB" },
    ],
    highlights: [
      "Antarmuka interaktif dengan Next.js dan TypeScript",
      "Backend MongoDB untuk penyimpanan data produk",
      "Autentikasi untuk kontrol akses pengguna",
    ],
  },
  {
    id: "instagroom-mobile",
    title: "Instagroom Mobile",
    description:
      "Aplikasi media sosial lintas platform untuk Android dan iOS dengan fitur posting foto, pencarian pengguna, like, dan follow.",
    imageUrl: "/images/ig.png",
    liveUrl:
      "https://expo.dev/accounts/nickzad/projects/instagram/builds/a9fac095-cf3e-4ce6-aedd-a938038f379b",
    techStack: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "GraphQL" },
    ],
    highlights: [
      "Unggah dan jelajahi postingan foto di Android dan iOS",
      "Pencarian pengguna serta interaksi like dan follow",
      "GraphQL API dengan caching Redis untuk mempercepat pengambilan data",
    ],
  },
  {
    id: "football-profile",
    title: "Football Profile",
    description:
      "Aplikasi web profil klub sepak bola Indonesia dengan integrasi AI agent dan autentikasi OAuth 2.0.",
    imageUrl: "/images/football.png",
    liveUrl: "https://indonesian-football-profile.vercel.app/",
    techStack: [
      { name: "React" },
      { name: "Express.js" },
      { name: "Gemini AI" },
    ],
    highlights: [
      "Integrasi Gemini AI agent untuk fitur berbantuan AI",
      "Tampilan profil klub dengan komponen React yang reusable",
      "Backend Node.js dan Express.js dengan login Google dan Facebook (OAuth 2.0)",
    ],
  },
  {
    id: "papikos-cms",
    title: "Papikos CMS",
    description:
      "Content Management System untuk platform pencarian kos-kosan dengan fitur CRUD lengkap.",
    imageUrl: "/images/public.png",
    liveUrl: "https://papikos-public.vercel.app/",
    techStack: [
      { name: "React" },
      { name: "Node.js" },
      { name: "PostgreSQL" },
    ],
    highlights: [
      "Full CRUD operations",
      "Role-based access control",
      "PostgreSQL relational database",
    ],
  },
] as const;
