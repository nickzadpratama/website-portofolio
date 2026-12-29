// ============================================================
// FILE: src/types/index.ts
// Deskripsi: Definisi semua TypeScript interfaces untuk data portofolio.
// ============================================================

// ----- Enums & Union Types -----

/** Varian tombol */
export type ButtonVariant = "primary" | "outline" | "ghost";

/** Ukuran tombol */
export type ButtonSize = "sm" | "md" | "lg";

// ----- Core Interfaces -----

/** Informasi kontak */
export interface ContactInfo {
  readonly phone: string;
  readonly email: string;
  readonly location: string;
  readonly linkedin?: string;
  readonly github?: string;
}

/** Data profil utama */
export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly bio: string;
  readonly avatarUrl: string;
  readonly resumeUrl: string;
  readonly contact: ContactInfo;
}

// ----- Skills -----

/** Satu skill individual */
export interface Skill {
  readonly name: string;
  readonly icon?: string;
}

/** Grup skill berdasarkan kategori */
export interface SkillGroup {
  readonly category: string;
  readonly skills: readonly Skill[];
}

// ----- Projects -----

/** Satu tech stack item di proyek */
export interface TechTag {
  readonly name: string;
}

/** Tombol tautan di kartu proyek */
export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

/** Data satu proyek portofolio */
export interface Project {
  readonly id: string;
  readonly title: string;
  readonly period: string;
  readonly description: string;
  readonly imageUrl: string;
  /** Tujuan saat gambar atau judul proyek diklik */
  readonly liveUrl: string;
  readonly highlights: readonly string[];
  readonly techStack: readonly TechTag[];
  readonly links: readonly ProjectLink[];
}

// ----- Experience -----

/** Data satu riwayat pekerjaan */
export interface Experience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly location?: string;
  readonly startDate: string;
  readonly endDate: string | null;
  readonly period?: string;
  readonly description?: string;
  readonly responsibilities: readonly string[];
}

// ----- Education & Certification -----

/** Data pendidikan formal */
export interface Education {
  readonly program: string;
  readonly institution: string;
  readonly period: string;
  readonly focus?: string;
  readonly transcriptUrl?: string;
}

/** Data sertifikasi profesional */
export interface Certification {
  readonly name: string;
  readonly issuer: string;
  readonly year: number | string;
  readonly credentialUrl?: string;
}

// ----- Navigation -----

/** Item navigasi */
export interface NavItem {
  readonly label: string;
  readonly href: string;
}

// ----- Component Props -----

/** Props untuk komponen Button */
export interface ButtonProps {
  readonly children: React.ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly href?: string;
  readonly download?: boolean;
  readonly className?: string;
  readonly onClick?: () => void;
}

/** Props untuk komponen SectionWrapper */
export interface SectionWrapperProps {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly children: React.ReactNode;
  readonly className?: string;
}

/** Props untuk komponen ProjectCard */
export interface ProjectCardProps {
  readonly project: Project;
}

/** Props untuk komponen ExperienceCard */
export interface ExperienceCardProps {
  readonly experience: Experience;
  readonly isLast?: boolean;
}

/** Props untuk komponen EducationCard */
export interface EducationCardProps {
  readonly education: Education;
}

/** Props untuk komponen CertificationBadge */
export interface CertificationBadgeProps {
  readonly certification: Certification;
}

/** Props untuk komponen SkillBadge */
export interface SkillBadgeProps {
  readonly skill: Skill;
}

/** Props untuk komponen SocialLink */
export interface SocialLinkProps {
  readonly href: string;
  readonly label: string;
  readonly icon: React.ReactNode;
}

/** Props untuk Navbar */
export interface NavbarProps {
  readonly items: readonly NavItem[];
}

