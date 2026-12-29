import type { Experience } from "@/types";

export const experiences: readonly Experience[] = [
  {
    id: "ai-python-engineer-lilt",
    company: "LILT",
    role: "AI & Python Engineer (Freelance)",
    startDate: "2026-11",
    endDate: null,
    period: "November 2026 — Sekarang",
    responsibilities: [
      "Developed and calibrated localized Indonesian domain and coding evaluation tasks across multiple AI projects, building deterministic Python data generators, reference solutions, and containerized Docker runtime environments.",
      "Authored structured domain guidelines, evaluation rubrics, and reusable skill specifications (SKILL.md) alongside Python verification utilities to test frontier LLM coding and reasoning capabilities.",
      "Built automated pytest validation suites and executed multi-model calibration and quality-gating pipelines (linting, automated task gating, and evaluation harnesses) to ensure high reliability across edge cases.",
    ],
  },
  {
    id: "data-engineer-tazbiya",
    company: "Tazbiya Brand",
    role: "Data Engineer",
    startDate: "2025-05",
    endDate: "2026-06",
    period: "Mei 2025 — Juni 2026",
    description:
      "Membangun dan mengelola pipeline data untuk kebutuhan bisnis dan analitik.",
    responsibilities: [
      "Merancang dan mengimplementasi data pipeline menggunakan Apache Airflow",
      "Mengelola database dan optimasi query untuk performa tinggi",
      "Kolaborasi dengan tim bisnis untuk kebutuhan data reporting",
    ],
  },
  {
    id: "data-analyst-mhb",
    company: "PT Mitra Hasil Bumi",
    role: "Data Analyst",
    startDate: "2025-01",
    endDate: "2025-05",
    period: "Januari 2025 — Mei 2025",
    description:
      "Menganalisis data HR untuk mendukung pengambilan keputusan strategis.",
    responsibilities: [
      "Analisis data karyawan dan pembuatan dashboard HR",
      "Automasi proses reporting menggunakan Python dan SQL",
      "Penyusunan laporan berkala untuk manajemen",
    ],
  },
  {
    id: "senior-data-analyst-cyberindo",
    company: "PT Cyberindo Aditama",
    role: "Senior Data Analyst",
    startDate: "2024-03",
    endDate: "2024-09",
    period: "Maret 2024 — September 2024",
    description:
      "Memimpin tim analisis data dan mengembangkan solusi business intelligence.",
    responsibilities: [
      "Memimpin inisiatif data analysis untuk berbagai proyek",
      "Mengembangkan model data dan dashboard untuk stakeholder",
      "Mentoring junior analyst dalam best practices",
    ],
  },
  {
    id: "risk-management-analyst-woori",
    company: "Bank Woori Saudara",
    role: "Risk Management Analyst",
    startDate: "2021-08",
    endDate: "2024-03",
    period: "Agustus 2021 — Maret 2024",
    description:
      "Mengelola analisis risiko dan compliance di sektor perbankan.",
    responsibilities: [
      "Analisis risiko kredit dan operasional",
      "Penyusunan laporan risiko untuk regulasi perbankan",
      "Implementasi framework manajemen risiko",
    ],
  },
] as const;
