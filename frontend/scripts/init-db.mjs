import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env.local") });
dotenv.config({ path: path.join(__dirname, "../.env") });

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL;

if (!connectionString) {
  console.error("❌ Error: No DATABASE_URL or POSTGRES_URL found in environment variables.");
  console.log("Usage: DATABASE_URL=\"postgresql://...\" node scripts/init-db.mjs");
  process.exit(1);
}

console.log("🔄 Connecting to PostgreSQL database...");

const pool = new Pool({
  connectionString,
  ssl:
    connectionString.includes("localhost") || connectionString.includes("127.0.0.1")
      ? false
      : { rejectUnauthorized: false },
});

async function main() {
  const client = await pool.connect();
  try {
    console.log("✅ Connected! Creating tables...");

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

    console.log("✅ Database schema initialized successfully!");
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error("❌ Failed to initialize database:", err);
  process.exit(1);
});
