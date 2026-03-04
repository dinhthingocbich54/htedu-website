export interface Course {
  id: string;
  title: string;
  slug: string;
  category: 'ielts' | 'toeic' | 'kids-box';
  level: string;
  duration: string;
  schedule: string;
  targetScore: string;
  description: string;
  objectives: string[];
  price?: number;
  nextClass: string;
  spotsLeft: number;
  instructor: Instructor[];
  badge?: string;

  // optional
  audience?: string;
  overview?: string;
  image?: string; 
  coverImage?: string; // 👈 THÊM DÒNG NÀY
}
export interface Instructor {
  id: string;
  name: string;
  slug: string;
  title: string;
  avatar: string;
  coverImage?: string; // 👈 KHAI BÁO Ở ĐÂY
  credentials: string[];
  experience: string;
  specialties: string[];
  achievements: string[];
  bio: string;
  quote?: string;

}

export interface Testimonial {
  id: string;
  name: string;
  avatar?: string;
  course: string;
  rating: number;
  review: string;
  result: string;
  videoUrl?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  course: string;
  message?: string;
}
