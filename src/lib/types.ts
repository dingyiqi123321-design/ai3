export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  avatar?: string;
  createdAt: string;
  lastLoginAt?: string;
  emailVerified?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetCompletionDate?: string;
  status: 'active' | 'completed' | 'on-hold' | 'cancelled';
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  members: string[];
  tags: string[];
}

export interface SubProject {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetCompletionDate?: string;
  status: 'active' | 'completed' | 'on-hold' | 'cancelled';
  parentProjectId: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  assignedTo?: string;
  projectId: string;
  subProjectId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}