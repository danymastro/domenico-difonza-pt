-- DFD Studio Cloudflare D1 Schema

CREATE TABLE IF NOT EXISTS app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS research (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  abstract TEXT NOT NULL,
  full_content TEXT,
  authors TEXT NOT NULL,
  journal TEXT,
  year INTEGER,
  volume TEXT,
  doi TEXT,
  doi_url TEXT,
  category TEXT NOT NULL,
  key_findings TEXT,
  citation TEXT,
  pmid TEXT,
  pdf_url TEXT,
  image_url TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  read_time TEXT NOT NULL,
  image_url TEXT,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  goal TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'nuovo',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS transformations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  duration TEXT NOT NULL,
  details TEXT NOT NULL,
  before_img TEXT NOT NULL,
  after_img TEXT NOT NULL,
  stats_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS conferences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  event TEXT NOT NULL,
  edition TEXT NOT NULL,
  date TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  authors TEXT NOT NULL,
  topic TEXT NOT NULL,
  badge TEXT NOT NULL,
  international INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS bio_profile (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  headline TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  extended_bio TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS academic_timeline (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  institution TEXT NOT NULL,
  grade TEXT,
  period TEXT NOT NULL,
  description TEXT NOT NULL,
  badge TEXT NOT NULL,
  highlight INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faqs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);
