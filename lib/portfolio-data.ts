import type { RowDataPacket } from "mysql2";
import { getDbPool } from "./db";

export type ProjectData = {
  title: string;
  desc: string;
  details: string;
  tech: string[];
  repoUrl: string;
  iconName: string;
};

export type FeatureData = {
  title: string;
  desc: string;
  iconName: string;
  cardStyle: string;
  iconBoxStyle: string;
};

export type PortfolioData = {
  projects: ProjectData[];
  skills: string[];
  features: FeatureData[];
  source: "mysql" | "fallback";
};

const DEFAULT_PROJECTS: ProjectData[] = [
  {
    title: "Sistem Autentikasi & Proteksi Halaman",
    desc: "Aplikasi fullstack Next.js 16 dengan fitur register, login, manajemen sesi terenkripsi, dan halaman profil mahasiswa terproteksi.",
    details:
      "Dibangun menggunakan Next.js 16 App Router, Prisma ORM, dan database MySQL. Mendukung validasi NIM mahasiswa, proteksi rute dashboard/profil menggunakan middleware proxy, serta hashing password yang aman.",
    tech: ["Next.js 16", "Prisma ORM", "MySQL", "TypeScript"],
    repoUrl: "https://github.com/2406033-Faisal/praktikum-web-2026-/tree/p-8",
    iconName: "ShieldCheck",
  },
  {
    title: "Aplikasi CRUD Data Mahasiswa",
    desc: "Sistem manajemen data akademik (Create, Read, Update, Delete) terintegrasi penuh dengan database MySQL.",
    details:
      "Memungkinkan pengelolaan data mahasiswa secara real-time melalui REST API Next.js, dilengkapi antarmuka responsif menggunakan Tailwind CSS dan validasi input sisi klien maupun server.",
    tech: ["Next.js", "MySQL", "REST API", "Tailwind CSS"],
    repoUrl: "https://github.com/2406033-Faisal/praktikum-web-2026-/tree/p-7",
    iconName: "Database",
  },
  {
    title: "Eksplorasi UI Modern & Animasi Interaktif",
    desc: "Antarmuka web bertema gelap dengan efek sorotan Spotlight, kartu animasi Motion, dan komponen aksesibel.",
    details:
      "Menggabungkan paradigma copy-paste component dari shadcn/ui dengan efek visual ala Aceternity UI serta pustaka animasi deklaratif Motion dan ikon vektor Lucide React.",
    tech: ["shadcn/ui", "Motion", "Lucide React", "Tailwind"],
    repoUrl: "https://github.com/2406033-Faisal",
    iconName: "Layout",
  },
];

const DEFAULT_SKILLS: string[] = [
  "Next.js 16",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Prisma ORM",
  "MySQL",
  "shadcn/ui",
  "Motion",
  "Git & GitHub",
];

const DEFAULT_FEATURES: FeatureData[] = [
  {
    title: "Fullstack Web Development",
    desc: "Membangun aplikasi web end-to-end menggunakan Next.js 16 App Router, TypeScript, dan sistem autentikasi terproteksi.",
    iconName: "Sparkles",
    cardStyle:
      "from-sky-950/70 via-slate-950 to-slate-950 border-sky-500/20 hover:border-sky-500/50",
    iconBoxStyle: "bg-sky-500/15 border-sky-500/30 text-sky-300",
  },
  {
    title: "Database & REST API Design",
    desc: "Perancangan skema database relasional MySQL menggunakan Prisma ORM serta integrasi REST API yang terstruktur.",
    iconName: "Compass",
    cardStyle:
      "from-rose-950/70 via-slate-950 to-slate-950 border-rose-500/20 hover:border-rose-500/50",
    iconBoxStyle: "bg-rose-500/15 border-rose-500/30 text-rose-300",
  },
  {
    title: "Modern & Interactive UI",
    desc: "Antarmuka responsif dan aksesibel dengan Tailwind CSS, komponen shadcn/ui, serta micro-interactions berbasis Motion.",
    iconName: "FileCheck2",
    cardStyle:
      "from-emerald-950/70 via-slate-950 to-slate-950 border-emerald-500/20 hover:border-emerald-500/50",
    iconBoxStyle: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  },
  {
    title: "Clean Architecture & Code Structure",
    desc: "Penerapan struktur folder modular, konvensi penamaan tipe TypeScript yang ketat, serta aturan komponen yang konsisten.",
    iconName: "SearchCode",
    cardStyle:
      "from-indigo-950/80 via-[#090d1e] to-[#060814] border-indigo-500/25 hover:border-indigo-400/50",
    iconBoxStyle: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
  },
];

interface SkillRow extends RowDataPacket {
  name: string;
}

interface FeatureRow extends RowDataPacket {
  title: string;
  description: string;
  icon_name: string;
  card_style: string;
  icon_box_style: string;
}

interface ProjectRow extends RowDataPacket {
  title: string;
  description: string;
  details: string;
  tech: string | string[];
  repo_url: string;
  icon_name: string;
}

function parseTech(raw: string | string[]): string[] {
  if (Array.isArray(raw)) return raw;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const pool = getDbPool();
  if (!pool) {
    return {
      projects: DEFAULT_PROJECTS,
      skills: DEFAULT_SKILLS,
      features: DEFAULT_FEATURES,
      source: "fallback",
    };
  }

  try {
    const [[skillRows], [featureRows], [projectRows]] = await Promise.all([
      pool.query<SkillRow[]>(
        "SELECT name FROM skills ORDER BY sort_order ASC, id ASC"
      ),
      pool.query<FeatureRow[]>(
        "SELECT title, description, icon_name, card_style, icon_box_style FROM features ORDER BY sort_order ASC, id ASC"
      ),
      pool.query<ProjectRow[]>(
        "SELECT title, description, details, tech, repo_url, icon_name FROM projects ORDER BY sort_order ASC, id ASC"
      ),
    ]);

    return {
      skills:
        skillRows.length > 0 ? skillRows.map((row) => row.name) : DEFAULT_SKILLS,
      features:
        featureRows.length > 0
          ? featureRows.map((row) => ({
              title: row.title,
              desc: row.description,
              iconName: row.icon_name,
              cardStyle: row.card_style,
              iconBoxStyle: row.icon_box_style,
            }))
          : DEFAULT_FEATURES,
      projects:
        projectRows.length > 0
          ? projectRows.map((row) => ({
              title: row.title,
              desc: row.description,
              details: row.details,
              tech: parseTech(row.tech),
              repoUrl: row.repo_url,
              iconName: row.icon_name,
            }))
          : DEFAULT_PROJECTS,
      source: "mysql",
    };
  } catch {
    return {
      projects: DEFAULT_PROJECTS,
      skills: DEFAULT_SKILLS,
      features: DEFAULT_FEATURES,
      source: "fallback",
    };
  }
}
