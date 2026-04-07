'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { Project, Task } from '@/lib/apiClient';
import { useApiClient } from '@/lib/useApiClient';
import { useT } from '@/lib/i18n';
import Link from 'next/link';

export default function ProjectPage() {
  const params = useParams();
  const projectId = params.id as string;
  const { t } = useT();
  const api = useApiClient();

  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingProject, setLoadingProject] = useState(true);
  const [generatingPlan, setGeneratingPlan] = useState(false);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    try {
      const [proj, taskList] = await Promise.all([
        api.getProject(projectId),
        api.getTasks(projectId),
      ]);
      setProject(proj);
      setTasks(taskList);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.loadingProject);
    } finally {
      setLoadingProject(false);
    }
  }, [projectId, t]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handleGeneratePlan() {
    setGeneratingPlan(true);
    setError('');
    try {
      const newTasks = await api.generatePlan(projectId);
      setTasks(newTasks);
      setProject((p) => p ? { ...p, status: 'active' } : p);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.generatePlan);
    } finally {
      setGeneratingPlan(false);
    }
  }

  if (loadingProject) {
    return (
      <main className="page-center">
        <p className="muted">{t.loadingProject}</p>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="page-center">
        <div className="card">
          <p className="error">{error || t.projectNotFound}</p>
          <Link href="/" className="btn-secondary">{t.backToHome}</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-top">
      <div className="card wide">
        <div className="project-header">
          <div>
            <Link href="/" className="back-link">{t.newProject}</Link>
            <h1>{project.objective}</h1>
            <span className={`badge badge-${project.status}`}>{project.status}</span>
          </div>
          <button
            className="btn-primary"
            onClick={handleGeneratePlan}
            disabled={generatingPlan}
          >
            {generatingPlan ? t.generating : t.generatePlan}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {generatingPlan && (
          <p className="muted generating-msg">{t.aiGenerating}</p>
        )}

        {tasks.length > 0 && (
          <section className="tasks-section">
            <h2>{t.tasks} <span className="task-count">({tasks.length})</span></h2>
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.id} className="task-item">
                  <div className="task-main">
                    <span className="task-name">{task.name}</span>
                    <span className={`badge badge-${task.status}`}>{task.status}</span>
                  </div>
                  <div className="task-meta">
                    {task.estimatedHours != null && (
                      <span>⏱ {task.estimatedHours}{t.estimatedHours}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tasks.length === 0 && !generatingPlan && (
          <p className="muted empty-msg">
            {t.noTasksYet}<strong>{t.noTasksYetBold}</strong>{t.noTasksYetSuffix}
          </p>
        )}
      </div>
    </main>
  );
}
