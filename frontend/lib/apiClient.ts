import type { Locale } from './i18n';

export interface Project {
  id: string;
  name: string;
  objective: string;
  description?: string | null;
  status: string;
  estimatedHours?: number | null;
  dueDate?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
  objective: string;
  description?: string | null;
  estimatedHours?: number | null;
  status: string;
  priority: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Factory — returns all API functions with Accept-Language pre-set
// ---------------------------------------------------------------------------
export function createApiClient(locale: Locale) {
  const baseHeaders = {
    'Content-Type': 'application/json',
    'Accept-Language': locale,
  };

  async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
    return fetch(path, {
      ...init,
      headers: {
        ...baseHeaders,
        ...(init?.headers ?? {}),
      },
    });
  }

  async function createProject(data: {
    objective: string;
    name?: string;
    description?: string;
    estimated_hours?: number;
    due_date?: string;
  }): Promise<Project> {
    const res = await apiFetch('/api/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error((err as { error?: string }).error ?? 'Failed to create project');
    }
    return res.json();
  }

  async function getProject(id: string): Promise<Project> {
    const res = await apiFetch(`/api/projects/${id}`);
    if (!res.ok) throw new Error('Project not found');
    return res.json();
  }

  async function generatePlan(id: string): Promise<Task[]> {
    const res = await apiFetch(`/api/projects/${id}/plan`, { method: 'POST' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error((err as { error?: string }).error ?? 'Failed to generate plan');
    }
    return res.json();
  }

  async function getTasks(id: string): Promise<Task[]> {
    const res = await apiFetch(`/api/projects/${id}/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
  }

  return { createProject, getProject, generatePlan, getTasks };
}
