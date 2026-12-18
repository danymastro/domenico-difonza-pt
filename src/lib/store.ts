import type { D1Database } from "@cloudflare/workers-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import {
  initialResearch,
  initialBlogPosts,
  initialContacts,
  initialTransformations,
  initialConferences,
  academicBioData,
  professionalServicesData,
  initialBioProfile,
  initialFaqs,
} from "./seed-data";
import {
  ScientificResearch,
  BlogPost,
  ContactMessage,
  PhysicalTransformation,
  ConferencePresentation,
  AcademicDegree,
  ProfessionalService,
  BioProfile,
  FaqItem,
  TransformationStat,
} from "./types";

interface D1Env {
  DB?: D1Database;
}

// In-memory fallback (used only when D1 binding is not available, e.g. during static prerendering)
let researchStore: ScientificResearch[] = [...initialResearch];
let blogStore: BlogPost[] = [...initialBlogPosts];
let contactStore: ContactMessage[] = [...initialContacts];
let transformationStore: PhysicalTransformation[] = [...initialTransformations];
const conferenceStore: ConferencePresentation[] = [...initialConferences];
let bioProfileStore: BioProfile = { ...initialBioProfile };
let academicStore: AcademicDegree[] = [...academicBioData];
let faqStore: FaqItem[] = [...initialFaqs];

let d1SeededInIsolate = false;

async function getDB(): Promise<D1Database | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const db = (env as unknown as D1Env).DB;
    if (!db) return null;
    if (!d1SeededInIsolate) {
      await ensureSeeded(db);
      d1SeededInIsolate = true;
    }
    return db;
  } catch {
    return null;
  }
}

async function ensureSeeded(db: D1Database): Promise<void> {
  const meta = await db
    .prepare("SELECT value FROM app_meta WHERE key = ?")
    .bind("seeded_v1")
    .first<{ value: string }>();

  if (meta?.value === "1") return;

  const statements = [];

  for (const r of initialResearch) {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO research
           (id, title, slug, abstract, full_content, authors, journal, year, volume, doi, doi_url, category, key_findings, citation, pmid, pdf_url, image_url, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          r.id,
          r.title,
          r.slug,
          r.abstract,
          r.fullContent ?? null,
          r.authors,
          r.journal ?? null,
          r.year ?? null,
          r.volume ?? null,
          r.doi ?? null,
          r.doiUrl ?? null,
          r.category,
          r.keyFindings ?? null,
          r.citation ?? null,
          r.pmid ?? null,
          r.pdfUrl ?? null,
          r.imageUrl ?? null,
          r.createdAt
        )
    );
  }

  for (const c of initialContacts) {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO contacts (id, name, email, phone, goal, message, status, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          c.id,
          c.name,
          c.email,
          c.phone ?? null,
          c.goal ?? null,
          c.message ?? null,
          c.status,
          c.createdAt
        )
    );
  }

  for (const t of initialTransformations) {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO transformations (id, title, client, duration, details, before_img, after_img, stats_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          t.id,
          t.title,
          t.client,
          t.duration,
          t.details,
          t.beforeImg,
          t.afterImg,
          JSON.stringify(t.stats ?? []),
          t.createdAt
        )
    );
  }

  for (const conf of initialConferences) {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO conferences (id, title, event, edition, date, location, type, authors, topic, badge, international)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          conf.id,
          conf.title,
          conf.event,
          conf.edition,
          conf.date,
          conf.location,
          conf.type,
          conf.authors,
          conf.topic,
          conf.badge,
          conf.international ? 1 : 0
        )
    );
  }

  statements.push(
    db
      .prepare(
        `INSERT OR IGNORE INTO bio_profile (id, headline, short_bio, extended_bio, updated_at)
         VALUES (1, ?, ?, ?, ?)`
      )
      .bind(
        initialBioProfile.headline,
        initialBioProfile.shortBio,
        initialBioProfile.extendedBio,
        initialBioProfile.updatedAt
      )
  );

  academicBioData.forEach((deg, index) => {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO academic_timeline (id, title, institution, grade, period, description, badge, highlight, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          deg.id,
          deg.title,
          deg.institution,
          deg.grade ?? null,
          deg.period,
          deg.description,
          deg.badge,
          deg.highlight ? 1 : 0,
          index + 1
        )
    );
  });

  for (const faq of initialFaqs) {
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO faqs (id, question, answer, sort_order)
           VALUES (?, ?, ?, ?)`
        )
        .bind(faq.id, faq.question, faq.answer, faq.sortOrder)
    );
  }

  statements.push(
    db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('seeded_v1', '1')")
  );

  await db.batch(statements);
}

/* ─────────────────────────── RESEARCH ─────────────────────────── */

interface ResearchRow {
  id: number;
  title: string;
  slug: string;
  abstract: string;
  full_content: string | null;
  authors: string;
  journal: string | null;
  year: number | null;
  volume: string | null;
  doi: string | null;
  doi_url: string | null;
  category: string;
  key_findings: string | null;
  citation: string | null;
  pmid: string | null;
  pdf_url: string | null;
  image_url: string | null;
  created_at: string;
}

function mapResearch(row: ResearchRow): ScientificResearch {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    abstract: row.abstract,
    fullContent: row.full_content ?? undefined,
    authors: row.authors,
    journal: row.journal ?? undefined,
    year: row.year ?? undefined,
    volume: row.volume ?? undefined,
    doi: row.doi ?? undefined,
    doiUrl: row.doi_url ?? undefined,
    category: row.category,
    keyFindings: row.key_findings ?? undefined,
    citation: row.citation ?? undefined,
    pmid: row.pmid ?? undefined,
    pdfUrl: row.pdf_url ?? undefined,
    imageUrl: row.image_url ?? undefined,
    createdAt: row.created_at,
  };
}

export async function getResearchList(): Promise<ScientificResearch[]> {
  const db = await getDB();
  if (!db) return researchStore;
  const { results } = await db
    .prepare("SELECT * FROM research ORDER BY COALESCE(year, 0) DESC, id DESC")
    .all<ResearchRow>();
  return results.map(mapResearch);
}

export async function getResearchBySlug(slug: string): Promise<ScientificResearch | undefined> {
  const db = await getDB();
  if (!db) return researchStore.find((r) => r.slug === slug);
  const row = await db
    .prepare("SELECT * FROM research WHERE slug = ?")
    .bind(slug)
    .first<ResearchRow>();
  return row ? mapResearch(row) : undefined;
}

export async function addResearch(
  item: Omit<ScientificResearch, "id" | "createdAt">
): Promise<ScientificResearch> {
  const createdAt = new Date().toISOString().split("T")[0];
  const db = await getDB();
  if (!db) {
    const newItem: ScientificResearch = { ...item, id: Date.now(), createdAt };
    researchStore.unshift(newItem);
    return newItem;
  }
  const result = await db
    .prepare(
      `INSERT INTO research
       (title, slug, abstract, full_content, authors, journal, year, volume, doi, doi_url, category, key_findings, citation, pmid, pdf_url, image_url, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      item.title,
      item.slug,
      item.abstract,
      item.fullContent ?? null,
      item.authors,
      item.journal ?? null,
      item.year ?? null,
      item.volume ?? null,
      item.doi ?? null,
      item.doiUrl ?? null,
      item.category,
      item.keyFindings ?? null,
      item.citation ?? null,
      item.pmid ?? null,
      item.pdfUrl ?? null,
      item.imageUrl ?? null,
      createdAt
    )
    .run();
  return { ...item, id: Number(result.meta.last_row_id), createdAt };
}

export async function updateResearch(
  id: number,
  item: Partial<Omit<ScientificResearch, "id" | "createdAt">>
): Promise<ScientificResearch | null> {
  const db = await getDB();
  if (!db) {
    const idx = researchStore.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const existing = researchStore[idx];
    const merged: ScientificResearch = {
      ...existing,
      title: item.title !== undefined ? item.title : existing.title,
      slug: item.slug !== undefined ? item.slug : existing.slug,
      abstract: item.abstract !== undefined ? item.abstract : existing.abstract,
      fullContent: item.fullContent !== undefined ? item.fullContent : existing.fullContent,
      authors: item.authors !== undefined ? item.authors : existing.authors,
      journal: item.journal !== undefined ? item.journal : existing.journal,
      year: item.year !== undefined ? item.year : existing.year,
      volume: item.volume !== undefined ? item.volume : existing.volume,
      doi: item.doi !== undefined ? item.doi : existing.doi,
      doiUrl: item.doiUrl !== undefined ? item.doiUrl : existing.doiUrl,
      category: item.category !== undefined ? item.category : existing.category,
      keyFindings: item.keyFindings !== undefined ? item.keyFindings : existing.keyFindings,
      citation: item.citation !== undefined ? item.citation : existing.citation,
      pmid: item.pmid !== undefined ? item.pmid : existing.pmid,
      pdfUrl: item.pdfUrl !== undefined ? item.pdfUrl : existing.pdfUrl,
      imageUrl: item.imageUrl !== undefined ? item.imageUrl : existing.imageUrl,
    };
    if (researchStore.some((r) => r.id !== id && r.slug === merged.slug)) {
      throw new Error("Esiste già un paper con questo slug URL");
    }
    researchStore[idx] = merged;
    return merged;
  }

  const row = await db
    .prepare("SELECT * FROM research WHERE id = ?")
    .bind(id)
    .first<ResearchRow>();
  if (!row) return null;

  const existing = mapResearch(row);
  const merged: ScientificResearch = {
    ...existing,
    title: item.title !== undefined ? item.title : existing.title,
    slug: item.slug !== undefined ? item.slug : existing.slug,
    abstract: item.abstract !== undefined ? item.abstract : existing.abstract,
    fullContent: item.fullContent !== undefined ? item.fullContent : existing.fullContent,
    authors: item.authors !== undefined ? item.authors : existing.authors,
    journal: item.journal !== undefined ? item.journal : existing.journal,
    year: item.year !== undefined ? item.year : existing.year,
    volume: item.volume !== undefined ? item.volume : existing.volume,
    doi: item.doi !== undefined ? item.doi : existing.doi,
    doiUrl: item.doiUrl !== undefined ? item.doiUrl : existing.doiUrl,
    category: item.category !== undefined ? item.category : existing.category,
    keyFindings: item.keyFindings !== undefined ? item.keyFindings : existing.keyFindings,
    citation: item.citation !== undefined ? item.citation : existing.citation,
    pmid: item.pmid !== undefined ? item.pmid : existing.pmid,
    pdfUrl: item.pdfUrl !== undefined ? item.pdfUrl : existing.pdfUrl,
    imageUrl: item.imageUrl !== undefined ? item.imageUrl : existing.imageUrl,
  };

  await db
    .prepare(
      `UPDATE research
       SET title = ?, slug = ?, abstract = ?, full_content = ?, authors = ?, journal = ?, year = ?, volume = ?, doi = ?, doi_url = ?, category = ?, key_findings = ?, citation = ?, pmid = ?, pdf_url = ?, image_url = ?
       WHERE id = ?`
    )
    .bind(
      merged.title,
      merged.slug,
      merged.abstract,
      merged.fullContent ?? null,
      merged.authors,
      merged.journal ?? null,
      merged.year ?? null,
      merged.volume ?? null,
      merged.doi ?? null,
      merged.doiUrl ?? null,
      merged.category,
      merged.keyFindings ?? null,
      merged.citation ?? null,
      merged.pmid ?? null,
      merged.pdfUrl ?? null,
      merged.imageUrl ?? null,
      id
    )
    .run();

  return merged;
}

export async function deleteResearch(id: number): Promise<boolean> {
  const db = await getDB();
  if (!db) {
    const prevLen = researchStore.length;
    researchStore = researchStore.filter((r) => r.id !== id);
    return researchStore.length < prevLen;
  }
  const res = await db.prepare("DELETE FROM research WHERE id = ?").bind(id).run();
  return (res.meta.changes ?? 0) > 0;
}

/* ─────────────────────────── CONFERENCES ─────────────────────────── */

interface ConferenceRow {
  id: number;
  title: string;
  event: string;
  edition: string;
  date: string;
  location: string;
  type: ConferencePresentation["type"];
  authors: string;
  topic: string;
  badge: string;
  international: number;
}

export async function getConferences(): Promise<ConferencePresentation[]> {
  const db = await getDB();
  if (!db) return conferenceStore;
  const { results } = await db
    .prepare("SELECT * FROM conferences ORDER BY id ASC")
    .all<ConferenceRow>();
  return results.map((r) => ({
    id: r.id,
    title: r.title,
    event: r.event,
    edition: r.edition,
    date: r.date,
    location: r.location,
    type: r.type,
    authors: r.authors,
    topic: r.topic,
    badge: r.badge,
    international: r.international === 1,
  }));
}

/* ─────────────────────────── BIO & TIMELINE ─────────────────────────── */

interface BioProfileRow {
  headline: string;
  short_bio: string;
  extended_bio: string;
  updated_at: string;
}

export async function getBioProfile(): Promise<BioProfile> {
  const db = await getDB();
  if (!db) return bioProfileStore;
  const row = await db
    .prepare("SELECT headline, short_bio, extended_bio, updated_at FROM bio_profile WHERE id = 1")
    .first<BioProfileRow>();
  if (!row) return initialBioProfile;
  return {
    headline: row.headline,
    shortBio: row.short_bio,
    extendedBio: row.extended_bio,
    updatedAt: row.updated_at,
  };
}

export async function updateBioProfile(
  data: Partial<Omit<BioProfile, "updatedAt">>
): Promise<BioProfile> {
  const current = await getBioProfile();
  const updated: BioProfile = {
    headline: data.headline ?? current.headline,
    shortBio: data.shortBio ?? current.shortBio,
    extendedBio: data.extendedBio ?? current.extendedBio,
    updatedAt: new Date().toISOString().split("T")[0],
  };
  const db = await getDB();
  if (!db) {
    bioProfileStore = updated;
    return updated;
  }
  await db
    .prepare(
      `INSERT INTO bio_profile (id, headline, short_bio, extended_bio, updated_at)
       VALUES (1, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         headline = excluded.headline,
         short_bio = excluded.short_bio,
         extended_bio = excluded.extended_bio,
         updated_at = excluded.updated_at`
    )
    .bind(updated.headline, updated.shortBio, updated.extendedBio, updated.updatedAt)
    .run();
  return updated;
}

interface AcademicRow {
  id: string;
  title: string;
  institution: string;
  grade: string | null;
  period: string;
  description: string;
  badge: string;
  highlight: number;
  sort_order: number;
}

function mapAcademic(row: AcademicRow): AcademicDegree {
  return {
    id: row.id,
    title: row.title,
    institution: row.institution,
    grade: row.grade ?? undefined,
    period: row.period,
    description: row.description,
    badge: row.badge,
    highlight: row.highlight === 1,
  };
}

export async function getAcademicBio(): Promise<AcademicDegree[]> {
  const db = await getDB();
  if (!db) return academicStore;
  const { results } = await db
    .prepare("SELECT * FROM academic_timeline ORDER BY sort_order ASC, rowid ASC")
    .all<AcademicRow>();
  return results.map(mapAcademic);
}

export async function addAcademicDegree(
  item: Omit<AcademicDegree, "id"> & { id?: string }
): Promise<AcademicDegree> {
  const id =
    item.id?.trim() ||
    `${item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 32)}-${Date.now().toString(36)}`;
  const created: AcademicDegree = { ...item, id };
  const db = await getDB();
  if (!db) {
    academicStore.unshift(created);
    return created;
  }
  const maxOrder = await db
    .prepare("SELECT COALESCE(MAX(sort_order), 0) AS m FROM academic_timeline")
    .first<{ m: number }>();
  await db
    .prepare(
      `INSERT INTO academic_timeline (id, title, institution, grade, period, description, badge, highlight, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      created.id,
      created.title,
      created.institution,
      created.grade ?? null,
      created.period,
      created.description,
      created.badge,
      created.highlight ? 1 : 0,
      (maxOrder?.m ?? 0) + 1
    )
    .run();
  return created;
}

export async function updateAcademicDegree(
  id: string,
  item: Partial<Omit<AcademicDegree, "id">>
): Promise<AcademicDegree | null> {
  const db = await getDB();
  if (!db) {
    const idx = academicStore.findIndex((d) => d.id === id);
    if (idx === -1) return null;
    academicStore[idx] = { ...academicStore[idx], ...item };
    return academicStore[idx];
  }
  const existing = await db
    .prepare("SELECT * FROM academic_timeline WHERE id = ?")
    .bind(id)
    .first<AcademicRow>();
  if (!existing) return null;
  const merged = { ...mapAcademic(existing), ...item };
  await db
    .prepare(
      `UPDATE academic_timeline
       SET title = ?, institution = ?, grade = ?, period = ?, description = ?, badge = ?, highlight = ?
       WHERE id = ?`
    )
    .bind(
      merged.title,
      merged.institution,
      merged.grade ?? null,
      merged.period,
      merged.description,
      merged.badge,
      merged.highlight ? 1 : 0,
      id
    )
    .run();
  return merged;
}

export async function deleteAcademicDegree(id: string): Promise<boolean> {
  const db = await getDB();
  if (!db) {
    const prev = academicStore.length;
    academicStore = academicStore.filter((d) => d.id !== id);
    return academicStore.length < prev;
  }
  const res = await db
    .prepare("DELETE FROM academic_timeline WHERE id = ?")
    .bind(id)
    .run();
  return (res.meta.changes ?? 0) > 0;
}

/* ─────────────────────────── FAQS ─────────────────────────── */

interface FaqRow {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
}

export async function getFaqs(): Promise<FaqItem[]> {
  const db = await getDB();
  if (!db) return faqStore;
  const { results } = await db
    .prepare("SELECT * FROM faqs ORDER BY sort_order ASC, id ASC")
    .all<FaqRow>();
  return results.map((r) => ({
    id: r.id,
    question: r.question,
    answer: r.answer,
    sortOrder: r.sort_order,
  }));
}

export async function addFaq(item: { question: string; answer: string }): Promise<FaqItem> {
  const db = await getDB();
  if (!db) {
    const created: FaqItem = {
      id: Date.now(),
      question: item.question,
      answer: item.answer,
      sortOrder: faqStore.length + 1,
    };
    faqStore.push(created);
    return created;
  }
  const maxOrder = await db
    .prepare("SELECT COALESCE(MAX(sort_order), 0) AS m FROM faqs")
    .first<{ m: number }>();
  const sortOrder = (maxOrder?.m ?? 0) + 1;
  const res = await db
    .prepare("INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)")
    .bind(item.question, item.answer, sortOrder)
    .run();
  return {
    id: Number(res.meta.last_row_id),
    question: item.question,
    answer: item.answer,
    sortOrder,
  };
}

export async function updateFaq(
  id: number,
  item: Partial<Pick<FaqItem, "question" | "answer" | "sortOrder">>
): Promise<FaqItem | null> {
  const db = await getDB();
  if (!db) {
    const idx = faqStore.findIndex((f) => f.id === id);
    if (idx === -1) return null;
    faqStore[idx] = { ...faqStore[idx], ...item };
    return faqStore[idx];
  }
  const existing = await db
    .prepare("SELECT * FROM faqs WHERE id = ?")
    .bind(id)
    .first<FaqRow>();
  if (!existing) return null;
  const merged: FaqItem = {
    id: existing.id,
    question: item.question ?? existing.question,
    answer: item.answer ?? existing.answer,
    sortOrder: item.sortOrder ?? existing.sort_order,
  };
  await db
    .prepare("UPDATE faqs SET question = ?, answer = ?, sort_order = ? WHERE id = ?")
    .bind(merged.question, merged.answer, merged.sortOrder, id)
    .run();
  return merged;
}

export async function deleteFaq(id: number): Promise<boolean> {
  const db = await getDB();
  if (!db) {
    const prev = faqStore.length;
    faqStore = faqStore.filter((f) => f.id !== id);
    return faqStore.length < prev;
  }
  const res = await db.prepare("DELETE FROM faqs WHERE id = ?").bind(id).run();
  return (res.meta.changes ?? 0) > 0;
}

/* ─────────────────────────── SERVICES ─────────────────────────── */

export async function getProfessionalServices(): Promise<ProfessionalService[]> {
  return professionalServicesData;
}

/* ─────────────────────────── BLOG ─────────────────────────── */

interface BlogRow {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  read_time: string;
  image_url: string | null;
  is_published: number;
  created_at: string;
}

function mapBlog(row: BlogRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category,
    readTime: row.read_time,
    imageUrl: row.image_url ?? undefined,
    isPublished: row.is_published === 1,
    createdAt: row.created_at,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const db = await getDB();
  if (!db) return blogStore;
  const { results } = await db
    .prepare("SELECT * FROM blog_posts ORDER BY id DESC")
    .all<BlogRow>();
  return results.map(mapBlog);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const db = await getDB();
  if (!db) return blogStore.find((p) => p.slug === slug);
  const row = await db
    .prepare("SELECT * FROM blog_posts WHERE slug = ?")
    .bind(slug)
    .first<BlogRow>();
  return row ? mapBlog(row) : undefined;
}

export async function addBlogPost(item: Omit<BlogPost, "id" | "createdAt">): Promise<BlogPost> {
  const createdAt = new Date().toISOString().split("T")[0];
  const db = await getDB();
  if (!db) {
    const newItem: BlogPost = { ...item, id: Date.now(), createdAt };
    blogStore.unshift(newItem);
    return newItem;
  }
  const res = await db
    .prepare(
      `INSERT INTO blog_posts (title, slug, excerpt, content, category, read_time, image_url, is_published, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      item.title,
      item.slug,
      item.excerpt,
      item.content,
      item.category,
      item.readTime,
      item.imageUrl ?? null,
      item.isPublished ? 1 : 0,
      createdAt
    )
    .run();
  return { ...item, id: Number(res.meta.last_row_id), createdAt };
}

export async function updateBlogPost(
  id: number,
  item: Partial<Omit<BlogPost, "id" | "createdAt">>
): Promise<BlogPost | null> {
  const db = await getDB();
  if (!db) {
    const idx = blogStore.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    const existing = blogStore[idx];
    const merged: BlogPost = {
      ...existing,
      title: item.title !== undefined ? item.title : existing.title,
      slug: item.slug !== undefined ? item.slug : existing.slug,
      excerpt: item.excerpt !== undefined ? item.excerpt : existing.excerpt,
      content: item.content !== undefined ? item.content : existing.content,
      category: item.category !== undefined ? item.category : existing.category,
      readTime: item.readTime !== undefined ? item.readTime : existing.readTime,
      imageUrl: item.imageUrl !== undefined ? item.imageUrl : existing.imageUrl,
      isPublished: item.isPublished !== undefined ? item.isPublished : existing.isPublished,
    };
    if (blogStore.some((p) => p.id !== id && p.slug === merged.slug)) {
      throw new Error("Esiste già un articolo con questo slug URL");
    }
    blogStore[idx] = merged;
    return merged;
  }

  const row = await db
    .prepare("SELECT * FROM blog_posts WHERE id = ?")
    .bind(id)
    .first<BlogRow>();
  if (!row) return null;

  const existing = mapBlog(row);
  const merged: BlogPost = {
    ...existing,
    title: item.title !== undefined ? item.title : existing.title,
    slug: item.slug !== undefined ? item.slug : existing.slug,
    excerpt: item.excerpt !== undefined ? item.excerpt : existing.excerpt,
    content: item.content !== undefined ? item.content : existing.content,
    category: item.category !== undefined ? item.category : existing.category,
    readTime: item.readTime !== undefined ? item.readTime : existing.readTime,
    imageUrl: item.imageUrl !== undefined ? item.imageUrl : existing.imageUrl,
    isPublished: item.isPublished !== undefined ? item.isPublished : existing.isPublished,
  };

  await db
    .prepare(
      `UPDATE blog_posts
       SET title = ?, slug = ?, excerpt = ?, content = ?, category = ?, read_time = ?, image_url = ?, is_published = ?
       WHERE id = ?`
    )
    .bind(
      merged.title,
      merged.slug,
      merged.excerpt,
      merged.content,
      merged.category,
      merged.readTime,
      merged.imageUrl ?? null,
      merged.isPublished ? 1 : 0,
      id
    )
    .run();

  return merged;
}

export async function deleteBlogPost(id: number): Promise<boolean> {
  const db = await getDB();
  if (!db) {
    const prevLen = blogStore.length;
    blogStore = blogStore.filter((b) => b.id !== id);
    return blogStore.length < prevLen;
  }
  const res = await db.prepare("DELETE FROM blog_posts WHERE id = ?").bind(id).run();
  return (res.meta.changes ?? 0) > 0;
}

/* ─────────────────────────── CONTACTS ─────────────────────────── */

interface ContactRow {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  goal: string | null;
  message: string | null;
  status: ContactMessage["status"];
  created_at: string;
}

function mapContact(row: ContactRow): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone ?? undefined,
    goal: row.goal ?? undefined,
    message: row.message ?? undefined,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function getContacts(): Promise<ContactMessage[]> {
  const db = await getDB();
  if (!db) return contactStore;
  const { results } = await db
    .prepare("SELECT * FROM contacts ORDER BY id DESC")
    .all<ContactRow>();
  return results.map(mapContact);
}

export async function addContact(
  item: Omit<ContactMessage, "id" | "createdAt" | "status">
): Promise<ContactMessage> {
  const createdAt = new Date().toLocaleString("it-IT");
  const db = await getDB();
  if (!db) {
    const newItem: ContactMessage = { ...item, id: Date.now(), status: "nuovo", createdAt };
    contactStore.unshift(newItem);
    return newItem;
  }
  const res = await db
    .prepare(
      `INSERT INTO contacts (name, email, phone, goal, message, status, created_at)
       VALUES (?, ?, ?, ?, ?, 'nuovo', ?)`
    )
    .bind(
      item.name,
      item.email,
      item.phone ?? null,
      item.goal ?? null,
      item.message ?? null,
      createdAt
    )
    .run();
  return { ...item, id: Number(res.meta.last_row_id), status: "nuovo", createdAt };
}

export async function updateContactStatus(
  id: number,
  status: ContactMessage["status"]
): Promise<boolean> {
  const db = await getDB();
  if (!db) {
    const c = contactStore.find((item) => item.id === id);
    if (c) {
      c.status = status;
      return true;
    }
    return false;
  }
  const res = await db
    .prepare("UPDATE contacts SET status = ? WHERE id = ?")
    .bind(status, id)
    .run();
  return (res.meta.changes ?? 0) > 0;
}

/* ─────────────────────────── TRANSFORMATIONS ─────────────────────────── */

interface TransformationRow {
  id: number;
  title: string;
  client: string;
  duration: string;
  details: string;
  before_img: string;
  after_img: string;
  stats_json: string;
  created_at: string;
}

function mapTransformation(row: TransformationRow): PhysicalTransformation {
  let stats: TransformationStat[] = [];
  try {
    stats = JSON.parse(row.stats_json) as TransformationStat[];
  } catch {
    stats = [];
  }
  return {
    id: row.id,
    title: row.title,
    client: row.client,
    duration: row.duration,
    details: row.details,
    beforeImg: row.before_img,
    afterImg: row.after_img,
    stats,
    createdAt: row.created_at,
  };
}

export async function getTransformations(): Promise<PhysicalTransformation[]> {
  const db = await getDB();
  if (!db) return transformationStore;
  const { results } = await db
    .prepare("SELECT * FROM transformations ORDER BY id DESC")
    .all<TransformationRow>();
  return results.map(mapTransformation);
}

export async function addTransformation(
  item: Omit<PhysicalTransformation, "id" | "createdAt">
): Promise<PhysicalTransformation> {
  const createdAt = new Date().toISOString().split("T")[0];
  const db = await getDB();
  if (!db) {
    const newItem: PhysicalTransformation = { ...item, id: Date.now(), createdAt };
    transformationStore.unshift(newItem);
    return newItem;
  }
  const res = await db
    .prepare(
      `INSERT INTO transformations (title, client, duration, details, before_img, after_img, stats_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      item.title,
      item.client,
      item.duration,
      item.details,
      item.beforeImg,
      item.afterImg,
      JSON.stringify(item.stats ?? []),
      createdAt
    )
    .run();
  return { ...item, id: Number(res.meta.last_row_id), createdAt };
}

export async function updateTransformation(
  id: number,
  item: Partial<PhysicalTransformation>
): Promise<PhysicalTransformation | null> {
  const db = await getDB();
  if (!db) {
    const index = transformationStore.findIndex((t) => t.id === id);
    if (index !== -1) {
      transformationStore[index] = { ...transformationStore[index], ...item };
      return transformationStore[index];
    }
    return null;
  }
  const existing = await db
    .prepare("SELECT * FROM transformations WHERE id = ?")
    .bind(id)
    .first<TransformationRow>();
  if (!existing) return null;
  const merged = { ...mapTransformation(existing), ...item };
  await db
    .prepare(
      `UPDATE transformations
       SET title = ?, client = ?, duration = ?, details = ?, before_img = ?, after_img = ?, stats_json = ?
       WHERE id = ?`
    )
    .bind(
      merged.title,
      merged.client,
      merged.duration,
      merged.details,
      merged.beforeImg,
      merged.afterImg,
      JSON.stringify(merged.stats ?? []),
      id
    )
    .run();
  return merged;
}

export async function deleteTransformation(id: number): Promise<boolean> {
  const db = await getDB();
  if (!db) {
    const prevLen = transformationStore.length;
    transformationStore = transformationStore.filter((t) => t.id !== id);
    return transformationStore.length < prevLen;
  }
  const res = await db.prepare("DELETE FROM transformations WHERE id = ?").bind(id).run();
  return (res.meta.changes ?? 0) > 0;
}
