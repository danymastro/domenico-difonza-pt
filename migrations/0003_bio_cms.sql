-- Full CMS editing for Bio Hero & Academic Timeline logos

ALTER TABLE bio_profile ADD COLUMN photo_url TEXT;
ALTER TABLE bio_profile ADD COLUMN badge_label TEXT;
ALTER TABLE bio_profile ADD COLUMN pillars_json TEXT;
ALTER TABLE bio_profile ADD COLUMN logos_json TEXT;

ALTER TABLE academic_timeline ADD COLUMN logo_url TEXT;
