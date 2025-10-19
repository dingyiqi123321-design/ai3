'use client';

import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import AuthPage from '@/components/AuthPage';
import { ProjectList } from '@/components/ProjectList';
import { ProjectDetail } from '@/components/ProjectDetail';
import { Project } from '@/lib/types';
import { useAuth } from '@/contexts/AuthContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { CreateProjectForm } from '@/components/CreateProjectForm';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  if (showCreateForm) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CreateProjectForm
            onClose={() => setShowCreateForm(false)}
            onSuccess={() => {
              setShowCreateForm(false);
              // 刷新项目列表
              window.location.reload();
            }}
          />
        </div>
      </Layout>
    );
  }

  if (selectedProject) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProjectDetail
            project={selectedProject}
            onBack={() => setSelectedProject(null)}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProjectList
          onProjectSelect={setSelectedProject}
          onProjectCreate={() => setShowCreateForm(true)}
        />
      </div>
    </Layout>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}