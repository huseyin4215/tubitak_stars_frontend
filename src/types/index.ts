import { colors } from '../constants/theme';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  university?: string;
  class?: string;
  year?: number;
  followers: number;
  following: number;
  posts: number;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  images?: string[];
  course: string;
  author: User;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  postId: string;
  createdAt: string;
  likes: number;
  isLiked: boolean;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  university: string;
  color: string;
}

export interface TrendingTag {
  id: string;
  name: string;
  count: number;
  color: string;
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: typeof colors;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  university?: string;
  class?: string;
}

export interface CreatePostData {
  title: string;
  content: string;
  course: string;
  images?: string[];
  documents?: DocumentAttachment[];
}

export interface DocumentAttachment {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'word' | 'other';
  uri: string;
  size: number;
  mimeType: string;
}

export interface SearchResult {
  id: string;
  type: 'user' | 'post';
  title: string;
  subtitle: string;
  image?: string;
  metadata?: {
    course?: string;
    likes?: number;
    comments?: number;
    followers?: number;
    posts?: number;
  };
  user?: User;
  post?: Post;
}

export interface EditProfileData {
  name: string;
  bio?: string;
  university?: string;
  class?: string;
  year?: number;
  avatar?: string;
}
