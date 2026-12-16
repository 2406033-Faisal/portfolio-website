-- Database untuk Portfolio Website - Isal (2406033-Faisal)
-- Dapat diimpor langsung melalui HeidiSQL (Laragon) atau MySQL CLI

CREATE DATABASE IF NOT EXISTS `db_portfolio`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `db_portfolio`;

CREATE TABLE IF NOT EXISTS `skills` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_skills_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `features` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `icon_name` VARCHAR(50) NOT NULL,
  `card_style` VARCHAR(255) NOT NULL,
  `icon_box_style` VARCHAR(255) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_features_title` (`title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `details` TEXT NOT NULL,
  `tech` JSON NOT NULL,
  `repo_url` VARCHAR(255) NOT NULL,
  `icon_name` VARCHAR(50) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_projects_title` (`title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO `skills` (`name`, `sort_order`) VALUES
  ('Next.js 16', 1),
  ('React', 2),
  ('TypeScript', 3),
  ('Tailwind CSS', 4),
  ('Prisma ORM', 5),
  ('MySQL', 6),
  ('shadcn/ui', 7),
  ('Motion', 8),
  ('Git & GitHub', 9);

INSERT IGNORE INTO `features` (`title`, `description`, `icon_name`, `card_style`, `icon_box_style`, `sort_order`) VALUES
  (
    'Fullstack Web Development',
    'Membangun aplikasi web end-to-end menggunakan Next.js 16 App Router, TypeScript, dan sistem autentikasi terproteksi.',
    'Sparkles',
    'from-sky-950/70 via-slate-950 to-slate-950 border-sky-500/20 hover:border-sky-500/50',
    'bg-sky-500/15 border-sky-500/30 text-sky-300',
    1
  ),
  (
    'Database & REST API Design',
    'Perancangan skema database relasional MySQL menggunakan Prisma ORM serta integrasi REST API yang terstruktur.',
    'Compass',
    'from-rose-950/70 via-slate-950 to-slate-950 border-rose-500/20 hover:border-rose-500/50',
    'bg-rose-500/15 border-rose-500/30 text-rose-300',
    2
  ),
  (
    'Modern & Interactive UI',
    'Antarmuka responsif dan aksesibel dengan Tailwind CSS, komponen shadcn/ui, serta micro-interactions berbasis Motion.',
    'FileCheck2',
    'from-emerald-950/70 via-slate-950 to-slate-950 border-emerald-500/20 hover:border-emerald-500/50',
    'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    3
  ),
  (
    'Clean Architecture & Code Structure',
    'Penerapan struktur folder modular, konvensi penamaan tipe TypeScript yang ketat, serta aturan komponen yang konsisten.',
    'SearchCode',
    'from-indigo-950/80 via-[#090d1e] to-[#060814] border-indigo-500/25 hover:border-indigo-400/50',
    'bg-indigo-500/15 border-indigo-400/30 text-indigo-300',
    4
  );

INSERT IGNORE INTO `projects` (`title`, `description`, `details`, `tech`, `repo_url`, `icon_name`, `sort_order`) VALUES
  (
    'Sistem Autentikasi & Proteksi Halaman',
    'Aplikasi fullstack Next.js 16 dengan fitur register, login, manajemen sesi terenkripsi, dan halaman profil mahasiswa terproteksi.',
    'Dibangun menggunakan Next.js 16 App Router, Prisma ORM, dan database MySQL. Mendukung validasi NIM mahasiswa, proteksi rute dashboard/profil menggunakan middleware proxy, serta hashing password yang aman.',
    JSON_ARRAY('Next.js 16', 'Prisma ORM', 'MySQL', 'TypeScript'),
    'https://github.com/2406033-Faisal/praktikum-web-2026-/tree/p-8',
    'ShieldCheck',
    1
  ),
  (
    'Aplikasi CRUD Data Mahasiswa',
    'Sistem manajemen data akademik (Create, Read, Update, Delete) terintegrasi penuh dengan database MySQL.',
    'Memungkinkan pengelolaan data mahasiswa secara real-time melalui REST API Next.js, dilengkapi antarmuka responsif menggunakan Tailwind CSS dan validasi input sisi klien maupun server.',
    JSON_ARRAY('Next.js', 'MySQL', 'REST API', 'Tailwind CSS'),
    'https://github.com/2406033-Faisal/praktikum-web-2026-/tree/p-7',
    'Database',
    2
  ),
  (
    'Eksplorasi UI Modern & Animasi Interaktif',
    'Antarmuka web bertema gelap dengan efek sorotan Spotlight, kartu animasi Motion, dan komponen aksesibel.',
    'Menggabungkan paradigma copy-paste component dari shadcn/ui dengan efek visual ala Aceternity UI serta pustaka animasi deklaratif Motion dan ikon vektor Lucide React.',
    JSON_ARRAY('shadcn/ui', 'Motion', 'Lucide React', 'Tailwind'),
    'https://github.com/2406033-Faisal',
    'Layout',
    3
  );
