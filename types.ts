
export enum OpinionCategory {
  ACADEMIC = 'Académicas',
  INFRASTRUCTURE = 'Infraestructura',
  COEXISTENCE = 'Convivencia',
  EVENTS = 'Eventos y Actividades',
  OTHER = 'Otro',
}

export interface Comment {
  id: string;
  authorName: string; // "Estudiante" or admin name
  content: string;
  timestamp: number;
  isReplyByStudent?: boolean; // True if student, false/undefined if admin
}

export interface OfficialResponse {
  content: string;
  adminName: string;
  timestamp: number;
}

export interface Opinion {
  id: string;
  title: string;
  content: string;
  category: OpinionCategory;
  authorId?: string; // To track posts for "My Posts", even if anonymous
  authorDisplayName: string; // "Anónimo" or student's chosen name
  isAnonymous: boolean;
  timestamp: number;
  supports: number;
  comments: Comment[];
  officialResponse?: OfficialResponse | null;
  status: 'pending' | 'responded' | 'archived'; // Status for admin tracking
}

export enum UserRole {
  STUDENT = 'student',
  ADMIN = 'admin',
  NONE = 'none',
}

export interface AppNotification {
  id: string;
  message: string;
  timestamp: number;
  read: boolean;
  opinionId?: string; // Optional: link notification to an opinion
}

export interface User {
 id: string;
 name: string;
 role: UserRole;
}
