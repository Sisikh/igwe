export interface User {
  id: string;
  email: string;
  password_hash: string;
  api_key: string;
  created_at: string;
  updated_at: string;
}

export interface Video {
  id: string;
  user_id: string;
  title: string;
  description: string;
  duration: number;
  genre: string;
  tags: string[];
  thumbnail_url: string;
  video_url: string;
  views: number;
  created_at: string;
  updated_at: string;
}
