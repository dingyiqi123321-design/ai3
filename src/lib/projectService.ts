import { Project, SubProject, Task } from './types';

export class ProjectService {
  private static readonly PROJECTS_KEY = 'projects';
  private static readonly SUBPROJECTS_KEY = 'subprojects';
  private static readonly TASKS_KEY = 'tasks';

  // 项目相关方法
  static getAllProjects(): Project[] {
    try {
      const stored = localStorage.getItem(this.PROJECTS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  static getProjectById(id: string): Project | undefined {
    const projects = this.getAllProjects();
    return projects.find(p => p.id === id);
  }

  static getProjectsByUser(userId: string): Project[] {
    const projects = this.getAllProjects();
    return projects.filter(p => p.ownerId === userId || p.members.includes(userId));
  }

  static createProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const projects = this.getAllProjects();
    projects.push(newProject);
    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));

    return newProject;
  }

  static updateProject(id: string, updates: Partial<Project>): Project | undefined {
    const projects = this.getAllProjects();
    const index = projects.findIndex(p => p.id === id);

    if (index === -1) return undefined;

    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
    return projects[index];
  }

  static deleteProject(id: string): boolean {
    const projects = this.getAllProjects();
    const filtered = projects.filter(p => p.id !== id);

    if (filtered.length === projects.length) return false;

    // 删除相关的子项目和任务
    this.deleteSubProjectsByProject(id);
    this.deleteTasksByProject(id);

    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(filtered));
    return true;
  }

  // 子项目相关方法
  static getSubProjectsByProject(projectId: string): SubProject[] {
    try {
      const stored = localStorage.getItem(this.SUBPROJECTS_KEY);
      const subProjects = stored ? JSON.parse(stored) : [];
      return subProjects.filter((sp: SubProject) => sp.parentProjectId === projectId);
    } catch {
      return [];
    }
  }

  static createSubProject(subProject: Omit<SubProject, 'id' | 'createdAt' | 'updatedAt'>): SubProject {
    const newSubProject: SubProject = {
      ...subProject,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const subProjects = this.getAllSubProjects();
    subProjects.push(newSubProject);
    localStorage.setItem(this.SUBPROJECTS_KEY, JSON.stringify(subProjects));

    return newSubProject;
  }

  static updateSubProject(id: string, updates: Partial<SubProject>): SubProject | undefined {
    const subProjects = this.getAllSubProjects();
    const index = subProjects.findIndex(sp => sp.id === id);

    if (index === -1) return undefined;

    subProjects[index] = {
      ...subProjects[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(this.SUBPROJECTS_KEY, JSON.stringify(subProjects));
    return subProjects[index];
  }

  static deleteSubProject(id: string): boolean {
    const subProjects = this.getAllSubProjects();
    const filtered = subProjects.filter(sp => sp.id !== id);

    if (filtered.length === subProjects.length) return false;

    // 删除相关的任务
    this.deleteTasksBySubProject(id);

    localStorage.setItem(this.SUBPROJECTS_KEY, JSON.stringify(filtered));
    return true;
  }

  // 任务相关方法
  static getTasksByProject(projectId: string): Task[] {
    try {
      const stored = localStorage.getItem(this.TASKS_KEY);
      const tasks = stored ? JSON.parse(stored) : [];
      return tasks.filter((t: Task) => t.projectId === projectId);
    } catch {
      return [];
    }
  }

  static getTasksBySubProject(subProjectId: string): Task[] {
    try {
      const stored = localStorage.getItem(this.TASKS_KEY);
      const tasks = stored ? JSON.parse(stored) : [];
      return tasks.filter((t: Task) => t.subProjectId === subProjectId);
    } catch {
      return [];
    }
  }

  static createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const tasks = this.getAllTasks();
    tasks.push(newTask);
    localStorage.setItem(this.TASKS_KEY, JSON.stringify(tasks));

    return newTask;
  }

  static updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const tasks = this.getAllTasks();
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) return undefined;

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(this.TASKS_KEY, JSON.stringify(tasks));
    return tasks[index];
  }

  static deleteTask(id: string): boolean {
    const tasks = this.getAllTasks();
    const filtered = tasks.filter(t => t.id !== id);

    if (filtered.length === tasks.length) return false;

    localStorage.setItem(this.TASKS_KEY, JSON.stringify(filtered));
    return true;
  }

  // 私有辅助方法
  private static getAllSubProjects(): SubProject[] {
    try {
      const stored = localStorage.getItem(this.SUBPROJECTS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private static getAllTasks(): Task[] {
    try {
      const stored = localStorage.getItem(this.TASKS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private static deleteSubProjectsByProject(projectId: string): void {
    const subProjects = this.getAllSubProjects();
    const filtered = subProjects.filter(sp => sp.parentProjectId !== projectId);
    localStorage.setItem(this.SUBPROJECTS_KEY, JSON.stringify(filtered));
  }

  private static deleteTasksByProject(projectId: string): void {
    const tasks = this.getAllTasks();
    const filtered = tasks.filter(t => t.projectId !== projectId);
    localStorage.setItem(this.TASKS_KEY, JSON.stringify(filtered));
  }

  private static deleteTasksBySubProject(subProjectId: string): void {
    const tasks = this.getAllTasks();
    const filtered = tasks.filter(t => t.subProjectId !== subProjectId);
    localStorage.setItem(this.TASKS_KEY, JSON.stringify(filtered));
  }

  // 获取用户信息的辅助方法
  static getUserById(userId: string): { username: string; avatar?: string } | null {
    try {
      // 从localStorage获取用户数据
      const usersData = localStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];
      
      // 查找用户
      const user = users.find((u: any) => u.id === userId);
      if (user) {
        return { username: user.username, avatar: user.avatar };
      }
      
      // 如果在注册用户中没找到，检查默认用户
      const defaultUsers = [
        { id: '1', username: 'admin', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
        { id: '2', username: 'user1', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face' },
        { id: '3', username: 'user2', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' }
      ];
      
      const defaultUser = defaultUsers.find(u => u.id === userId);
      return defaultUser ? { username: defaultUser.username, avatar: defaultUser.avatar } : null;
    } catch {
      return null;
    }
  }

  // 初始化示例数据
  static initializeSampleData(): void {
    const projects = this.getAllProjects();
    if (projects.length === 0) {
      const sampleProjects: Project[] = [
        {
          id: crypto.randomUUID(),
          title: '网站重设计项目',
          description: '重新设计公司官网，提升用户体验',
          priority: 'high',
          targetCompletionDate: '2024-03-15',
          status: 'active',
          ownerId: '1',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
          members: ['1', '2', '3'],
          tags: ['设计', '前端']
        },
        {
          id: crypto.randomUUID(),
          title: '移动应用开发',
          description: '开发iOS和Android移动应用',
          priority: 'urgent',
          targetCompletionDate: '2024-02-28',
          status: 'active',
          ownerId: '2',
          createdAt: '2024-01-02T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
          members: ['1', '2'],
          tags: ['移动', '开发']
        }
      ];

      localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(sampleProjects));
    }
  }
}