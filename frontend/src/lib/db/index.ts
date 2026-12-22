import { Pool } from "pg";
import crypto from "crypto";
const uuidv4 = () => crypto.randomUUID();
import {
  DbUser,
  DbLead,
  DbTestimonial,
  DbBlogPost,
  DbGameTemplate,
  DbGameSession,
  DbUserProgress,
} from "./types";
import {
  INITIAL_TESTIMONIALS,
  INITIAL_GAME_TEMPLATES,
  INITIAL_BLOG_POSTS,
} from "./seed-data";
import { hashPassword } from "../auth";

const DATABASE_URL =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL;

let pool: Pool | null = null;
let dbInitialized = false;

// Fallback in-memory store for local testing without active PostgreSQL server
const memoryStore = {
  users: [] as DbUser[],
  leads: [] as DbLead[],
  testimonials: [...INITIAL_TESTIMONIALS],
  blogPosts: [...INITIAL_BLOG_POSTS],
  gameTemplates: [...INITIAL_GAME_TEMPLATES],
  gameSessions: [] as DbGameSession[],
  userProgress: [] as DbUserProgress[],
};

function getPool(): Pool | null {
  if (!DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: DATABASE_URL,
      ssl:
        DATABASE_URL.includes("localhost") || DATABASE_URL.includes("127.0.0.1")
          ? false
          : { rejectUnauthorized: false },
    });
  }
  return pool;
}

export async function initDatabase(): Promise<void> {
  if (dbInitialized) return;

  // The "admin123" default is for local development only. In production the
  // default admin account is created only when ADMIN_PASSWORD is set.
  const adminPassword =
    process.env.ADMIN_PASSWORD ||
    (process.env.NODE_ENV === "production" ? null : "admin123");
  if (!adminPassword) {
    console.warn("ADMIN_PASSWORD is not set: the default admin account will not be created.");
  }
  const adminPasswordHash = adminPassword ? await hashPassword(adminPassword) : null;
  const defaultAdmin: DbUser | null = adminPasswordHash ? {
    id: "admin-default-id",
    name: "Aarti Agarwal (Admin)",
    email: process.env.ADMIN_EMAIL || "admin@mathematicsgeek.com",
    phone: "+919639351708",
    student_class: "",
    board: "",
    role: "admin",
    status: "active",
    hashed_password: adminPasswordHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  } : null;

  const p = getPool();
  if (!p) {
    // Initialize in-memory store with default admin
    if (defaultAdmin && !memoryStore.users.some((u) => u.role === "admin")) {
      memoryStore.users.push(defaultAdmin);
    }
    dbInitialized = true;
    return;
  }

  try {
    const client = await p.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(64) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          phone VARCHAR(50) NOT NULL,
          student_class VARCHAR(50) DEFAULT '',
          board VARCHAR(50) DEFAULT '',
          role VARCHAR(50) DEFAULT 'student',
          status VARCHAR(50) DEFAULT 'pending',
          hashed_password TEXT NOT NULL,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS leads (
          id VARCHAR(64) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          phone VARCHAR(50) NOT NULL,
          email VARCHAR(255) DEFAULT '',
          city VARCHAR(100) DEFAULT '',
          state VARCHAR(100) DEFAULT '',
          country VARCHAR(100) DEFAULT 'India',
          student_class VARCHAR(50) DEFAULT '',
          board VARCHAR(50) DEFAULT '',
          preferred_mode VARCHAR(50) DEFAULT '',
          message TEXT DEFAULT '',
          source VARCHAR(100) DEFAULT 'website',
          status VARCHAR(50) DEFAULT 'pending',
          whatsapp_engaged BOOLEAN DEFAULT FALSE,
          tags JSONB DEFAULT '[]'::jsonb,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS testimonials (
          id VARCHAR(64) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          student_class VARCHAR(50) DEFAULT '',
          board VARCHAR(50) DEFAULT '',
          rating INTEGER NOT NULL,
          testimonial TEXT NOT NULL,
          improvement TEXT DEFAULT '',
          approved BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS blog_posts (
          id VARCHAR(64) PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          slug VARCHAR(255) UNIQUE NOT NULL,
          excerpt TEXT NOT NULL,
          content TEXT NOT NULL,
          featured_image TEXT DEFAULT '',
          category VARCHAR(100) NOT NULL,
          tags JSONB DEFAULT '[]'::jsonb,
          meta_title VARCHAR(255) DEFAULT '',
          meta_description TEXT DEFAULT '',
          meta_keywords JSONB DEFAULT '[]'::jsonb,
          author VARCHAR(255) DEFAULT 'Aarti Agarwal',
          read_time INTEGER DEFAULT 5,
          status VARCHAR(50) DEFAULT 'published',
          views INTEGER DEFAULT 0,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS game_templates (
          id VARCHAR(64) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          type VARCHAR(100) NOT NULL,
          description TEXT DEFAULT '',
          config JSONB DEFAULT '{}'::jsonb,
          topic VARCHAR(100) DEFAULT 'general',
          class_range JSONB DEFAULT '[6,7,8,9,10,11,12]'::jsonb,
          created_by VARCHAR(255) DEFAULT '',
          active BOOLEAN DEFAULT TRUE,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS game_sessions (
          id VARCHAR(64) PRIMARY KEY,
          template_id VARCHAR(64) NOT NULL,
          user_id VARCHAR(64) DEFAULT '',
          player_name VARCHAR(255) DEFAULT 'Anonymous',
          assigned_by VARCHAR(255) DEFAULT '',
          score INTEGER DEFAULT 0,
          total INTEGER DEFAULT 0,
          time_taken FLOAT DEFAULT 0,
          answers JSONB DEFAULT '[]'::jsonb,
          streak INTEGER DEFAULT 0,
          best_streak INTEGER DEFAULT 0,
          xp_earned INTEGER DEFAULT 0,
          status VARCHAR(50) DEFAULT 'active',
          questions JSONB DEFAULT '[]'::jsonb,
          time_limit INTEGER DEFAULT 60,
          started_at TIMESTAMPTZ DEFAULT NOW(),
          completed_at TIMESTAMPTZ
        );

        CREATE TABLE IF NOT EXISTS user_progress (
          id VARCHAR(64) PRIMARY KEY,
          user_id VARCHAR(64) DEFAULT '',
          player_name VARCHAR(255) UNIQUE NOT NULL,
          total_xp INTEGER DEFAULT 0,
          level INTEGER DEFAULT 1,
          games_played INTEGER DEFAULT 0,
          total_correct INTEGER DEFAULT 0,
          total_answered INTEGER DEFAULT 0,
          streak_best INTEGER DEFAULT 0,
          daily_streak INTEGER DEFAULT 0,
          topic_scores JSONB DEFAULT '{}'::jsonb,
          badges JSONB DEFAULT '[]'::jsonb,
          last_played TIMESTAMPTZ,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // Seed admin if missing
      const adminRes = await client.query(
        "SELECT id FROM users WHERE role = 'admin' LIMIT 1"
      );
      if (defaultAdmin && adminRes.rowCount === 0) {
        await client.query(
          `INSERT INTO users (id, name, email, phone, role, status, hashed_password)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            defaultAdmin.id,
            defaultAdmin.name,
            defaultAdmin.email,
            defaultAdmin.phone,
            defaultAdmin.role,
            defaultAdmin.status,
            defaultAdmin.hashed_password,
          ]
        );
      }

      // Seed testimonials if empty
      const testRes = await client.query(
        "SELECT id FROM testimonials LIMIT 1"
      );
      if (testRes.rowCount === 0) {
        for (const t of INITIAL_TESTIMONIALS) {
          await client.query(
            `INSERT INTO testimonials (id, name, student_class, board, rating, testimonial, improvement, approved, created_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            [
              t.id,
              t.name,
              t.student_class,
              t.board,
              t.rating,
              t.testimonial,
              t.improvement,
              t.approved,
              t.created_at,
            ]
          );
        }
      }

      // Seed game templates if empty
      const tmplRes = await client.query(
        "SELECT id FROM game_templates LIMIT 1"
      );
      if (tmplRes.rowCount === 0) {
        for (const tmpl of INITIAL_GAME_TEMPLATES) {
          await client.query(
            `INSERT INTO game_templates (id, name, type, description, config, topic, class_range, created_by, active, created_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
            [
              tmpl.id,
              tmpl.name,
              tmpl.type,
              tmpl.description,
              JSON.stringify(tmpl.config),
              tmpl.topic,
              JSON.stringify(tmpl.class_range),
              tmpl.created_by,
              tmpl.active,
              tmpl.created_at,
            ]
          );
        }
      }

      // Seed blog posts if empty
      const blogRes = await client.query("SELECT id FROM blog_posts LIMIT 1");
      if (blogRes.rowCount === 0) {
        for (const b of INITIAL_BLOG_POSTS) {
          await client.query(
            `INSERT INTO blog_posts (id, title, slug, excerpt, content, featured_image, category, tags, meta_title, meta_description, meta_keywords, author, read_time, status, views, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
            [
              b.id,
              b.title,
              b.slug,
              b.excerpt,
              b.content,
              b.featured_image,
              b.category,
              JSON.stringify(b.tags),
              b.meta_title,
              b.meta_description,
              JSON.stringify(b.meta_keywords),
              b.author,
              b.read_time,
              b.status,
              b.views,
              b.created_at,
              b.updated_at,
            ]
          );
        }
      }
      dbInitialized = true;
    } finally {
      client.release();
    }
  } catch (err) {
    console.warn("Postgres connection failed, falling back to memory store:", err);
    if (defaultAdmin && !memoryStore.users.some((u) => u.role === "admin")) {
      memoryStore.users.push(defaultAdmin);
    }
    dbInitialized = true;
  }
}

// ----------------- USERS -----------------
export async function getUsers(): Promise<Omit<DbUser, "hashed_password">[]> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query(
        "SELECT id, name, email, phone, student_class, board, role, status, created_at, updated_at FROM users ORDER BY created_at DESC"
      );
      return res.rows;
    } catch {}
  }
  return memoryStore.users.map(({ hashed_password, ...u }) => u);
}

export async function getUserByEmail(email: string): Promise<DbUser | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("SELECT * FROM users WHERE LOWER(email) = LOWER($1)", [email]);
      return res.rows[0] || null;
    } catch {}
  }
  return memoryStore.users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export async function getUserById(id: string): Promise<Omit<DbUser, "hashed_password"> | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query(
        "SELECT id, name, email, phone, student_class, board, role, status, created_at, updated_at FROM users WHERE id = $1",
        [id]
      );
      return res.rows[0] || null;
    } catch {}
  }
  const u = memoryStore.users.find((user) => user.id === id);
  if (!u) return null;
  const { hashed_password, ...safe } = u;
  return safe;
}

export async function createUser(data: Omit<DbUser, "id" | "created_at" | "updated_at">): Promise<DbUser> {
  await initDatabase();
  const newUser: DbUser = {
    id: uuidv4(),
    ...data,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const p = getPool();
  if (p) {
    try {
      await p.query(
        `INSERT INTO users (id, name, email, phone, student_class, board, role, status, hashed_password, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [
          newUser.id,
          newUser.name,
          newUser.email,
          newUser.phone,
          newUser.student_class,
          newUser.board,
          newUser.role,
          newUser.status,
          newUser.hashed_password,
          newUser.created_at,
          newUser.updated_at,
        ]
      );
      return newUser;
    } catch {}
  }
  memoryStore.users.unshift(newUser);
  return newUser;
}

export async function updateUser(id: string, data: Partial<DbUser>): Promise<Omit<DbUser, "hashed_password"> | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const fields: string[] = [];
      const values: any[] = [];
      let idx = 1;

      for (const [key, val] of Object.entries(data)) {
        if (key === "id") continue;
        fields.push(`${key} = $${idx++}`);
        values.push(val);
      }
      fields.push(`updated_at = $${idx++}`);
      values.push(new Date().toISOString());
      values.push(id);

      const query = `UPDATE users SET ${fields.join(", ")} WHERE id = $${idx} RETURNING id, name, email, phone, student_class, board, role, status, created_at, updated_at`;
      const res = await p.query(query, values);
      return res.rows[0] || null;
    } catch {}
  }
  const u = memoryStore.users.find((user) => user.id === id);
  if (!u) return null;
  Object.assign(u, data, { updated_at: new Date().toISOString() });
  const { hashed_password, ...safe } = u;
  return safe;
}

// ----------------- LEADS / INQUIRIES -----------------
export async function getLeads(): Promise<DbLead[]> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("SELECT * FROM leads ORDER BY created_at DESC");
      return res.rows;
    } catch {}
  }
  return [...memoryStore.leads];
}

export async function createLead(data: Omit<DbLead, "id" | "status" | "whatsapp_engaged" | "tags" | "created_at" | "updated_at">): Promise<DbLead> {
  await initDatabase();
  const newLead: DbLead = {
    id: uuidv4(),
    ...data,
    status: "pending",
    whatsapp_engaged: false,
    tags: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const p = getPool();
  if (p) {
    try {
      await p.query(
        `INSERT INTO leads (id, name, phone, email, city, state, country, student_class, board, preferred_mode, message, source, status, whatsapp_engaged, tags, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
        [
          newLead.id,
          newLead.name,
          newLead.phone,
          newLead.email,
          newLead.city,
          newLead.state,
          newLead.country,
          newLead.student_class,
          newLead.board,
          newLead.preferred_mode,
          newLead.message,
          newLead.source,
          newLead.status,
          newLead.whatsapp_engaged,
          JSON.stringify(newLead.tags),
          newLead.created_at,
          newLead.updated_at,
        ]
      );
      return newLead;
    } catch {}
  }
  memoryStore.leads.unshift(newLead);
  return newLead;
}

export async function updateLeadStatus(id: string, status: DbLead["status"]): Promise<boolean> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query(
        "UPDATE leads SET status = $1, updated_at = NOW() WHERE id = $2",
        [status, id]
      );
      return (res.rowCount ?? 0) > 0;
    } catch {}
  }
  const lead = memoryStore.leads.find((l) => l.id === id);
  if (!lead) return false;
  lead.status = status;
  lead.updated_at = new Date().toISOString();
  return true;
}

export async function deleteLead(id: string): Promise<boolean> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("DELETE FROM leads WHERE id = $1", [id]);
      return (res.rowCount ?? 0) > 0;
    } catch {}
  }
  const idx = memoryStore.leads.findIndex((l) => l.id === id);
  if (idx === -1) return false;
  memoryStore.leads.splice(idx, 1);
  return true;
}

export async function getLeadStats() {
  await initDatabase();
  const leads = await getLeads();
  return {
    total: leads.length,
    pending: leads.filter((l) => l.status === "pending").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    enrolled: leads.filter((l) => l.status === "enrolled").length,
  };
}

// ----------------- TESTIMONIALS -----------------
export async function getTestimonials(approvedOnly = true): Promise<DbTestimonial[]> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const query = approvedOnly
        ? "SELECT * FROM testimonials WHERE approved = TRUE ORDER BY created_at DESC"
        : "SELECT * FROM testimonials ORDER BY created_at DESC";
      const res = await p.query(query);
      return res.rows;
    } catch {}
  }
  return memoryStore.testimonials
    .filter((t) => (!approvedOnly ? true : t.approved))
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function createTestimonial(data: Omit<DbTestimonial, "id" | "approved" | "created_at">): Promise<DbTestimonial> {
  await initDatabase();
  const newTestimonial: DbTestimonial = {
    id: uuidv4(),
    ...data,
    approved: false,
    created_at: new Date().toISOString(),
  };

  const p = getPool();
  if (p) {
    try {
      await p.query(
        `INSERT INTO testimonials (id, name, student_class, board, rating, testimonial, improvement, approved, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [
          newTestimonial.id,
          newTestimonial.name,
          newTestimonial.student_class,
          newTestimonial.board,
          newTestimonial.rating,
          newTestimonial.testimonial,
          newTestimonial.improvement,
          newTestimonial.approved,
          newTestimonial.created_at,
        ]
      );
      return newTestimonial;
    } catch {}
  }
  memoryStore.testimonials.unshift(newTestimonial);
  return newTestimonial;
}

export async function approveTestimonial(id: string, approved: boolean): Promise<boolean> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("UPDATE testimonials SET approved = $1 WHERE id = $2", [approved, id]);
      return (res.rowCount ?? 0) > 0;
    } catch {}
  }
  const t = memoryStore.testimonials.find((item) => item.id === id);
  if (!t) return false;
  t.approved = approved;
  return true;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("DELETE FROM testimonials WHERE id = $1", [id]);
      return (res.rowCount ?? 0) > 0;
    } catch {}
  }
  const idx = memoryStore.testimonials.findIndex((item) => item.id === id);
  if (idx === -1) return false;
  memoryStore.testimonials.splice(idx, 1);
  return true;
}

export async function getTestimonialStats() {
  await initDatabase();
  const items = await getTestimonials(false);
  return {
    total: items.length,
    approved: items.filter((t) => t.approved).length,
    pending: items.filter((t) => !t.approved).length,
  };
}

// ----------------- BLOG POSTS -----------------
export async function getBlogPosts(category?: string, tag?: string, all = false): Promise<DbBlogPost[]> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      let query = all
        ? "SELECT * FROM blog_posts WHERE 1=1"
        : "SELECT * FROM blog_posts WHERE status = 'published'";
      const params: any[] = [];
      let idx = 1;

      if (category) {
        query += ` AND LOWER(category) = LOWER($${idx++})`;
        params.push(category);
      }
      query += " ORDER BY created_at DESC";
      const res = await p.query(query, params);
      let rows: DbBlogPost[] = res.rows;
      if (tag) {
        rows = rows.filter((r) => Array.isArray(r.tags) && r.tags.includes(tag));
      }
      return rows;
    } catch {}
  }
  let posts = memoryStore.blogPosts.filter((b) => (all ? true : b.status === "published"));
  if (category) {
    posts = posts.filter((b) => b.category.toLowerCase() === category.toLowerCase());
  }
  if (tag) {
    posts = posts.filter((b) => b.tags && b.tags.includes(tag));
  }
  return posts.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function getBlogPostBySlug(slug: string): Promise<DbBlogPost | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      await p.query("UPDATE blog_posts SET views = views + 1 WHERE slug = $1", [slug]);
      const res = await p.query("SELECT * FROM blog_posts WHERE slug = $1", [slug]);
      return res.rows[0] || null;
    } catch {}
  }
  const post = memoryStore.blogPosts.find((b) => b.slug === slug);
  if (post) {
    post.views += 1;
    return post;
  }
  return null;
}

export async function createBlogPost(data: Omit<DbBlogPost, "id" | "views" | "created_at" | "updated_at">): Promise<DbBlogPost> {
  await initDatabase();
  const newPost: DbBlogPost = {
    id: uuidv4(),
    ...data,
    views: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const p = getPool();
  if (p) {
    try {
      await p.query(
        `INSERT INTO blog_posts (id, title, slug, excerpt, content, featured_image, category, tags, meta_title, meta_description, meta_keywords, author, read_time, status, views, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
        [
          newPost.id,
          newPost.title,
          newPost.slug,
          newPost.excerpt,
          newPost.content,
          newPost.featured_image,
          newPost.category,
          JSON.stringify(newPost.tags),
          newPost.meta_title,
          newPost.meta_description,
          JSON.stringify(newPost.meta_keywords),
          newPost.author,
          newPost.read_time,
          newPost.status,
          newPost.views,
          newPost.created_at,
          newPost.updated_at,
        ]
      );
      return newPost;
    } catch {}
  }
  memoryStore.blogPosts.unshift(newPost);
  return newPost;
}

export async function updateBlogPost(id: string, data: Partial<DbBlogPost>): Promise<DbBlogPost | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const fields: string[] = [];
      const values: any[] = [];
      let idx = 1;

      for (const [key, val] of Object.entries(data)) {
        if (key === "id") continue;
        fields.push(`${key} = $${idx++}`);
        values.push(key === "tags" || key === "meta_keywords" ? JSON.stringify(val) : val);
      }
      fields.push(`updated_at = $${idx++}`);
      values.push(new Date().toISOString());
      values.push(id);

      const res = await p.query(
        `UPDATE blog_posts SET ${fields.join(", ")} WHERE id = $${idx} RETURNING *`,
        values
      );
      return res.rows[0] || null;
    } catch {}
  }
  const post = memoryStore.blogPosts.find((b) => b.id === id);
  if (!post) return null;
  Object.assign(post, data, { updated_at: new Date().toISOString() });
  return post;
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("DELETE FROM blog_posts WHERE id = $1", [id]);
      return (res.rowCount ?? 0) > 0;
    } catch {}
  }
  const idx = memoryStore.blogPosts.findIndex((b) => b.id === id);
  if (idx === -1) return false;
  memoryStore.blogPosts.splice(idx, 1);
  return true;
}

export async function getBlogCategories(): Promise<{ name: string; count: number }[]> {
  const posts = await getBlogPosts(undefined, undefined, false);
  const map: Record<string, number> = {};
  for (const post of posts) {
    map[post.category] = (map[post.category] || 0) + 1;
  }
  return Object.entries(map).map(([name, count]) => ({ name, count }));
}

export async function getRelatedPosts(slug: string, limit = 3): Promise<DbBlogPost[]> {
  const current = await getBlogPostBySlug(slug);
  if (!current) return [];
  const posts = await getBlogPosts(undefined, undefined, false);
  return posts
    .filter((p) => p.slug !== slug && (p.category === current.category || p.tags.some((t) => current.tags.includes(t))))
    .slice(0, limit);
}

// ----------------- GAMES -----------------
export async function getGameTemplates(topic?: string): Promise<DbGameTemplate[]> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      let query = "SELECT * FROM game_templates WHERE active = TRUE";
      const params: any[] = [];
      if (topic) {
        query += " AND topic = $1";
        params.push(topic);
      }
      query += " ORDER BY created_at ASC";
      const res = await p.query(query, params);
      return res.rows;
    } catch {}
  }
  let tmpls = memoryStore.gameTemplates.filter((t) => t.active);
  if (topic) {
    tmpls = tmpls.filter((t) => t.topic === topic);
  }
  return tmpls;
}

export async function getGameTemplateById(id: string): Promise<DbGameTemplate | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("SELECT * FROM game_templates WHERE id = $1", [id]);
      return res.rows[0] || null;
    } catch {}
  }
  return memoryStore.gameTemplates.find((t) => t.id === id) || null;
}

export async function createGameSession(templateId: string, playerName = "Anonymous"): Promise<DbGameSession | null> {
  await initDatabase();
  const template = await getGameTemplateById(templateId);
  if (!template) return null;

  const { generateQuestions } = await import("../question-generator");
  const topic = template.config.topics?.[0] || template.topic || "mental_math";
  const questions = generateQuestions(
    topic,
    template.config.difficulty_min || 2,
    template.config.question_count || 10,
    true
  );

  const session: DbGameSession = {
    id: uuidv4(),
    template_id: templateId,
    user_id: "",
    player_name: playerName,
    assigned_by: "",
    score: 0,
    total: questions.length,
    time_taken: 0,
    answers: [],
    streak: 0,
    best_streak: 0,
    xp_earned: 0,
    status: "active",
    questions,
    time_limit: template.config.time_limit || 60,
    started_at: new Date().toISOString(),
    completed_at: null,
  };

  const p = getPool();
  if (p) {
    try {
      await p.query(
        `INSERT INTO game_sessions (id, template_id, user_id, player_name, assigned_by, score, total, time_taken, answers, streak, best_streak, xp_earned, status, questions, time_limit, started_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
        [
          session.id,
          session.template_id,
          session.user_id,
          session.player_name,
          session.assigned_by,
          session.score,
          session.total,
          session.time_taken,
          JSON.stringify(session.answers),
          session.streak,
          session.best_streak,
          session.xp_earned,
          session.status,
          JSON.stringify(session.questions),
          session.time_limit,
          session.started_at,
        ]
      );
      return session;
    } catch {}
  }
  memoryStore.gameSessions.push(session);
  return session;
}

export async function getGameSession(id: string): Promise<DbGameSession | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("SELECT * FROM game_sessions WHERE id = $1", [id]);
      return res.rows[0] || null;
    } catch {}
  }
  return memoryStore.gameSessions.find((s) => s.id === id) || null;
}

export async function updateGameSession(id: string, data: Partial<DbGameSession>): Promise<DbGameSession | null> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const fields: string[] = [];
      const values: any[] = [];
      let idx = 1;

      for (const [key, val] of Object.entries(data)) {
        if (key === "id") continue;
        fields.push(`${key} = $${idx++}`);
        values.push(key === "answers" || key === "questions" ? JSON.stringify(val) : val);
      }
      values.push(id);

      const res = await p.query(
        `UPDATE game_sessions SET ${fields.join(", ")} WHERE id = $${idx} RETURNING *`,
        values
      );
      return res.rows[0] || null;
    } catch {}
  }
  const s = memoryStore.gameSessions.find((item) => item.id === id);
  if (!s) return null;
  Object.assign(s, data);
  return s;
}

// ----------------- LEADERBOARD & PROGRESS -----------------
export async function getLeaderboard(limit = 20): Promise<DbUserProgress[]> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query(
        "SELECT * FROM user_progress ORDER BY total_xp DESC, total_correct DESC LIMIT $1",
        [limit]
      );
      return res.rows;
    } catch {}
  }
  return [...memoryStore.userProgress]
    .sort((a, b) => b.total_xp - a.total_xp || b.total_correct - a.total_correct)
    .slice(0, limit);
}

export async function upsertUserProgress(playerName: string, xpGain: number, correct: number, answered: number): Promise<DbUserProgress> {
  await initDatabase();
  const p = getPool();
  if (p) {
    try {
      const res = await p.query("SELECT * FROM user_progress WHERE player_name = $1", [playerName]);
      if (res.rowCount && res.rowCount > 0) {
        const current = res.rows[0] as DbUserProgress;
        const totalXp = current.total_xp + xpGain;
        const level = Math.floor(totalXp / 100) + 1;
        const totalCorrect = current.total_correct + correct;
        const totalAnswered = current.total_answered + answered;
        const gamesPlayed = current.games_played + 1;

        const updateRes = await p.query(
          `UPDATE user_progress 
           SET total_xp = $1, level = $2, total_correct = $3, total_answered = $4, games_played = $5, last_played = NOW(), updated_at = NOW()
           WHERE player_name = $6 RETURNING *`,
          [totalXp, level, totalCorrect, totalAnswered, gamesPlayed, playerName]
        );
        return updateRes.rows[0];
      } else {
        const id = uuidv4();
        const level = Math.floor(xpGain / 100) + 1;
        const insertRes = await p.query(
          `INSERT INTO user_progress (id, player_name, total_xp, level, games_played, total_correct, total_answered, last_played)
           VALUES ($1, $2, $3, $4, 1, $5, $6, NOW()) RETURNING *`,
          [id, playerName, xpGain, level, correct, answered]
        );
        return insertRes.rows[0];
      }
    } catch {}
  }

  let progress = memoryStore.userProgress.find((up) => up.player_name === playerName);
  if (!progress) {
    progress = {
      id: uuidv4(),
      user_id: "",
      player_name: playerName,
      total_xp: xpGain,
      level: Math.floor(xpGain / 100) + 1,
      games_played: 1,
      total_correct: correct,
      total_answered: answered,
      streak_best: 0,
      daily_streak: 1,
      topic_scores: {},
      badges: [],
      last_played: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    memoryStore.userProgress.push(progress);
  } else {
    progress.total_xp += xpGain;
    progress.level = Math.floor(progress.total_xp / 100) + 1;
    progress.games_played += 1;
    progress.total_correct += correct;
    progress.total_answered += answered;
    progress.last_played = new Date().toISOString();
    progress.updated_at = new Date().toISOString();
  }
  return progress;
}

// ----------------- DASHBOARD STATS -----------------
export async function getDashboardStats() {
  const [leads, testimonials, blogPosts, gameTemplates, leaderboard] = await Promise.all([
    getLeads(),
    getTestimonials(false),
    getBlogPosts(undefined, undefined, true),
    getGameTemplates(),
    getLeaderboard(5),
  ]);

  return {
    leads: {
      total: leads.length,
      pending: leads.filter((l) => l.status === "pending").length,
      contacted: leads.filter((l) => l.status === "contacted").length,
      enrolled: leads.filter((l) => l.status === "enrolled").length,
    },
    testimonials: {
      total: testimonials.length,
      approved: testimonials.filter((t) => t.approved).length,
      pending: testimonials.filter((t) => !t.approved).length,
    },
    blog: {
      total: blogPosts.length,
      published: blogPosts.filter((b) => b.status === "published").length,
      drafts: blogPosts.filter((b) => b.status === "draft").length,
      total_views: blogPosts.reduce((acc, b) => acc + (b.views || 0), 0),
    },
    games: {
      templates_count: gameTemplates.length,
      top_players: leaderboard.map((p) => ({
        player_name: p.player_name,
        total_xp: p.total_xp,
        level: p.level,
      })),
    },
  };
}
