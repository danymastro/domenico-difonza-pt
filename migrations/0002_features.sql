-- Feature upgrades: featured research papers, custom colors, photo framing

ALTER TABLE research ADD COLUMN is_featured INTEGER NOT NULL DEFAULT 0;
ALTER TABLE research ADD COLUMN color TEXT;

ALTER TABLE conferences ADD COLUMN color TEXT;

ALTER TABLE academic_timeline ADD COLUMN color TEXT;

ALTER TABLE transformations ADD COLUMN before_pos_x REAL NOT NULL DEFAULT 50;
ALTER TABLE transformations ADD COLUMN before_pos_y REAL NOT NULL DEFAULT 50;
ALTER TABLE transformations ADD COLUMN before_zoom REAL NOT NULL DEFAULT 1;
ALTER TABLE transformations ADD COLUMN after_pos_x REAL NOT NULL DEFAULT 50;
ALTER TABLE transformations ADD COLUMN after_pos_y REAL NOT NULL DEFAULT 50;
ALTER TABLE transformations ADD COLUMN after_zoom REAL NOT NULL DEFAULT 1;
