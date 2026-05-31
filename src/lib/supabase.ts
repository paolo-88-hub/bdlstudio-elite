import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// ── Types TypeScript ─────────────────────────────────────────────────────────

export type ServiceCategory = "audiovisuel" | "design" | "code" | "drone";
export type CourseLevel     = "débutant" | "intermédiaire" | "avancé";

export interface Project {
  id:            string;
  title:         string;
  category:      ServiceCategory;
  thumbnail_url: string;
  before_url?:   string;
  after_url?:    string;
  tags:          string[];
  year:          string;
  description?:  string;
  created_at:    string;
}

export interface Course {
  id:             string;
  title:          string;
  description:    string;
  thumbnail_url:  string;
  preview_url:    string;
  duration_minutes: number;
  level:          CourseLevel;
  modules_count:  number;
  price:          number;
  instructor:     string;
  students_count: number;
  created_at:     string;
}

export interface Review {
  id:            string;
  project_title: string;
  author_name:   string;
  author_avatar?: string;
  creativity:    number;
  technique:     number;
  originality:   number;
  readability:   number;
  impact:        number;
  comment:       string;
  file_url?:     string;
  total_score:   number;
  created_at:    string;
}

export interface TimestampComment {
  time:   number;
  text:   string;
  author: string;
}

export interface BlogPost {
  id:            string;
  title:         string;
  excerpt:       string;
  content:       string;
  thumbnail_url: string;
  category:      string;
  author:        string;
  read_time:     number;
  slug:          string;
  featured:      boolean;
  created_at:    string;
}

export interface Partner {
  id:          string;
  name:        string;
  logo_url:    string;
  website:     string;
  description: string;
  category:    string;
}

export interface ContactForm {
  name:    string;
  email:   string;
  service: string;
  message: string;
}
