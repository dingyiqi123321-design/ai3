'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Project, SubProject } from '@/lib/types';
import { ProjectService } from '@/lib/projectService';
import { formatDate, getPriorityColor, getStatusColor } from '@/lib/utils';
import {
  ChevronRight,
  ChevronDown,
  Plus,
  Calendar,
  Flag,
  Users,
  Target,
  Folder,
  Clock
} from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  const [subProjects, setSubProjects] = useState<SubProject[]>([]);
  const [expandedSubProjects, setExpandedSubProjects] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadSubProjects();
  }, [project.id]);

  const loadSubProjects = () => {
    const subs = ProjectService.getSubProjectsByProject(project.id);
    setSubProjects(subs);
  };

  const toggleSubProject = (subProjectId: string) => {
    const newExpanded = new Set(expandedSubProjects);
    if (newExpanded.has(subProjectId)) {
      newExpanded.delete(subProjectId);
    } else {
      newExpanded.add(subProjectId);
    }
    setExpandedSubProjects(newExpanded);
  };

  const createSubProject = () => {
    const newSubProject: Omit<SubProject, 'id' | 'createdAt' | 'updatedAt'> = {
      title: '新子项目',
      description: '请添加子项目描述',
      priority: 'medium',
      status: 'active',
      parentProjectId: project.id,
    };

    ProjectService.createSubProject(newSubProject);
    loadSubProjects();
  };

  return (
    <div className="space-y-6">
      {/* 项目头部信息 */}
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="ghost" className="mb-4">
          <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
          返回项目列表
        </Button>
      </div>

      <Card className="apple-rounded apple-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl">{project.title}</CardTitle>
              <CardDescription className="text-lg">{project.description}</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(project.priority)}`}>
                {project.priority === 'urgent' ? '紧急' :
                 project.priority === 'high' ? '高' :
                 project.priority === 'medium' ? '中' : '低'}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                {project.status === 'active' ? '进行中' :
                 project.status === 'completed' ? '已完成' :
                 project.status === 'on-hold' ? '暂停' : '已取消'}
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <Users className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">项目成员</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{project.members.length} 人</p>
              </div>
            </div>

            {project.targetCompletionDate && (
              <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <Calendar className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">目标完成时间</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{formatDate(project.targetCompletionDate)}</p>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <Clock className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">创建时间</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{formatDate(project.createdAt)}</p>
              </div>
            </div>
          </div>

          {project.tags.length > 0 && (
            <div className="flex items-center space-x-3">
              <Flag className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>          )}
        </CardContent>
      </Card>

      {/* 子项目部分 */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">子项目</h3>
        <Button
          onClick={createSubProject}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          添加子项目
        </Button>
      </div>

      <div className="space-y-4">
        {subProjects.length === 0 ? (
          <Card className="apple-rounded apple-shadow">
            <CardContent className="text-center py-12">
              <Folder className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                暂无子项目
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                点击上方按钮添加子项目
              </p>
              <Button onClick={createSubProject} variant="outline">
                添加子项目
              </Button>
            </CardContent>
          </Card>
        ) : (
          subProjects.map((subProject) => (
            <Card
              key={subProject.id}
              className="apple-rounded apple-shadow hover:shadow-lg transition-all duration-200"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleSubProject(subProject.id)}
                    >
                      {expandedSubProjects.has(subProject.id) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </Button>
                    <div>
                      <CardTitle className="text-lg">{subProject.title}</CardTitle>
                      <CardDescription>{subProject.description}</CardDescription>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(subProject.priority)}`}>
                      {subProject.priority === 'urgent' ? '紧急' :
                       subProject.priority === 'high' ? '高' :
                       subProject.priority === 'medium' ? '中' : '低'}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subProject.status)}`}>
                      {subProject.status === 'active' ? '进行中' :
                       subProject.status === 'completed' ? '已完成' :
                       subProject.status === 'on-hold' ? '暂停' : '已取消'}
                    </span>
                  </div>
                </div>
              </CardHeader>

              {expandedSubProjects.has(subProject.id) && (
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-11">
                    {subProject.targetCompletionDate && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>目标: {formatDate(subProject.targetCompletionDate)}</span>
                      </div>
                    )}

                    {subProject.assignedTo && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <Target className="h-4 w-4" />
                        <span>分配给: {subProject.assignedTo}</span>
                      </div>
                    )}

                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-4 w-4" />
                      <span>创建: {formatDate(subProject.createdAt)}</span>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}