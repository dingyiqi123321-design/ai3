'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Project } from '@/lib/types';
import { ProjectService } from '@/lib/projectService';
import { useAuth } from '@/contexts/AuthContext';
import { formatDate, getPriorityColor, getStatusColor } from '@/lib/utils';
import { Plus, Users, Calendar, Flag, MoreVertical } from 'lucide-react';

interface ProjectListProps {
  onProjectSelect: (project: Project) => void;
  onProjectCreate: () => void;
}

export function ProjectList({ onProjectSelect, onProjectCreate }: ProjectListProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    if (user) {
      setLoading(true);
      try {
        // 初始化示例数据
        ProjectService.initializeSampleData();

        // 获取所有项目，实现项目共享
        const allProjects = ProjectService.getAllProjects();
        setProjects(allProjects);
      } catch (error) {
        console.error('加载项目失败:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            所有项目
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            共 {projects.length} 个项目（所有用户共享）
          </p>
        </div>
        <Button
          onClick={onProjectCreate}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          新建项目
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="apple-rounded apple-shadow hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:-translate-y-1"
            onClick={() => onProjectSelect(project)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg line-clamp-2">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {project.description}
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    // TODO: 显示项目菜单
                  }}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                    {project.priority === 'urgent' ? '紧急' :
                     project.priority === 'high' ? '高' :
                     project.priority === 'medium' ? '中' : '低'}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status === 'active' ? '进行中' :
                     project.status === 'completed' ? '已完成' :
                     project.status === 'on-hold' ? '暂停' : '已取消'}
                  </span>
                </div>
              </div>

              {project.targetCompletionDate && (
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>目标完成: {formatDate(project.targetCompletionDate)}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <span>创建者: {ProjectService.getUserById(project.ownerId)?.username || '未知用户'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{project.members.length} 名成员</span>
                </div>
              </div>

              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Flag className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            暂无项目
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            开始创建您的第一个项目吧！
          </p>
          <Button onClick={onProjectCreate} variant="outline">
            创建项目
          </Button>
        </div>
      )}
    </div>
  );
}