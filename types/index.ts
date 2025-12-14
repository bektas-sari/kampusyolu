// types/index.ts
export interface University {
  id: string;
  name: string;
  slug: string;
  location: string;
  type: 'Devlet' | 'Vakıf' | 'Vakıf MYO';
  logo_url?: string;
  cover_image_url?: string;
  description?: string;
  website?: string;
  email?: string;
  phone?: string;
  established_year?: number;
  total_students?: number;
  academic_staff?: number;
  world_ranking?: number;
  local_ranking?: number;
  campus_count?: number;
  has_dormitory?: boolean;
  has_scholarship?: boolean;
  latitude?: number;
  longitude?: number;
  created_at: string;
  updated_at: string;
}

export interface Department {
  id: string;
  university_id: string;
  name: string;
  faculty?: string;
  education_type: 'Örgün' | 'İkinci Öğretim' | 'Uzaktan';
  language: 'Türkçe' | 'İngilizce' | '%30 İngilizce' | '%50 İngilizce' | '%100 İngilizce';
  duration: number;
  quota?: number;
  placement_score?: number;
  min_score?: number;
  tuition_fee?: number;
  scholarship_info?: string;
  created_at: string;
}

export interface Review {
  id: string;
  university_id: string;
  user_id: string;
  rating: number;
  comment: string;
  pros: string[];
  cons: string[];
  helpful_count: number;
  is_verified: boolean;
  created_at: string;
  profiles?: {
    full_name?: string;
    avatar_url?: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'admin' | 'user' | 'moderator';
  created_at: string;
}