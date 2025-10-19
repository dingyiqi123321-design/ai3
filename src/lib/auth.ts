import { User } from './types';

// 模拟用户数据库
const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    password: 'password123',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    createdAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T12:00:00Z'
  },
  {
    id: '2',
    username: 'user1',
    email: 'user1@example.com',
    password: 'password123',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face',
    createdAt: '2024-01-02T00:00:00Z',
    lastLoginAt: '2024-01-14T10:30:00Z'
  },
  {
    id: '3',
    username: 'user2',
    email: 'user2@example.com',
    password: 'password123',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    createdAt: '2024-01-03T00:00:00Z',
    lastLoginAt: '2024-01-13T15:45:00Z'
  }
];

export class AuthService {
  private static readonly STORAGE_KEY = 'current_user';
  private static readonly USERS_STORAGE_KEY = 'users';

  static async login(username: string, password: string): Promise<User | null> {
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 获取所有用户（包括注册的用户和默认用户）
    const allUsers = this.getAllStoredUsers();
    const user = allUsers.find(u => u.username === username && u.password === password);

    if (user) {
      // 更新最后登录时间
      const updatedUser = {
        ...user,
        lastLoginAt: new Date().toISOString()
      };

      // 保存到localStorage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedUser));
      return updatedUser;
    }

    return null;
  }

  private static getAllStoredUsers(): User[] {
    try {
      // 获取注册的用户
      const storedUsers = localStorage.getItem(this.USERS_STORAGE_KEY);
      const registeredUsers = storedUsers ? JSON.parse(storedUsers) : [];
      
      // 合并默认用户和注册用户
      return [...MOCK_USERS, ...registeredUsers];
    } catch {
      return MOCK_USERS;
    }
  }

  static logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  static getCurrentUser(): User | null {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  static isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  static getAllUsers(): User[] {
    return MOCK_USERS.map(({ password, ...user }) => user);
  }

  static getUserById(id: string): User | undefined {
    const user = MOCK_USERS.find(u => u.id === id);
    return user ? { ...user, password: '' } : undefined;
  }
}