export interface DbUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  student_class: string;
  board: string;
  role: "admin" | "student";
  status: "pending" | "active" | "inactive";
  hashed_password: string;
  created_at: string;
  updated_at: string;
}

export interface DbLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  country: string;
  student_class: string;
  board: string;
  preferred_mode: string;
  message: string;
  source: string;
  status: "pending" | "contacted" | "enrolled" | "lost";
  whatsapp_engaged: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface DbTestimonial {
  id: string;
  name: string;
  student_class: string;
  board: string;
  rating: number;
  testimonial: string;
  improvement: string;
  approved: boolean;
  created_at: string;
}

export interface DbBlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  category: string;
  tags: string[];
  meta_title: string;
  meta_description: string;
  meta_keywords: string[];
  author: string;
  read_time: number;
  status: "draft" | "published";
  views: number;
  created_at: string;
  updated_at: string;
}

export interface DbGameTemplate {
  id: string;
  name: string;
  type: string;
  description: string;
  config: {
    time_limit?: number;
    question_count?: number;
    difficulty_min?: number;
    difficulty_max?: number;
    topics?: string[];
    operations?: string[];
  };
  topic: string;
  class_range: number[];
  created_by: string;
  active: boolean;
  created_at: string;
}

export interface DbGameSession {
  id: string;
  template_id: string;
  user_id: string;
  player_name: string;
  assigned_by: string;
  score: number;
  total: number;
  time_taken: number;
  answers: Array<{
    question_id: string;
    answer: string;
    is_correct: boolean;
    correct_answer: string;
    time_taken: number;
  }>;
  streak: number;
  best_streak: number;
  xp_earned: number;
  status: "active" | "completed" | "abandoned";
  questions: any[];
  time_limit: number;
  started_at: string;
  completed_at?: string | null;
}

export interface DbUserProgress {
  id: string;
  user_id: string;
  player_name: string;
  total_xp: number;
  level: number;
  games_played: number;
  total_correct: number;
  total_answered: number;
  streak_best: number;
  daily_streak: number;
  topic_scores: Record<string, { correct: number; total: number }>;
  badges: string[];
  last_played?: string | null;
  updated_at: string;
}

