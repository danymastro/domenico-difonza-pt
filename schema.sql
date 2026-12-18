CREATE TABLE IF NOT EXISTS scientific_research (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  abstract TEXT NOT NULL,
  full_content TEXT,
  authors TEXT NOT NULL,
  journal TEXT,
  year INTEGER,
  doi TEXT,
  category TEXT DEFAULT 'Biomeccanica',
  key_findings TEXT,
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Allenamento',
  read_time TEXT DEFAULT '5 min',
  image_url TEXT,
  is_published INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  goal TEXT,
  message TEXT,
  status TEXT DEFAULT 'nuovo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
