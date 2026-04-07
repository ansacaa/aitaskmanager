'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApiClient } from '@/lib/useApiClient';
import { useT } from '@/lib/i18n';

export default function HomePage() {
  const router = useRouter();
  const { t } = useT();
  const api = useApiClient();
  const [objective, setObjective] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!objective.trim()) return;
    setLoading(true);
    setError('');
    try {
      const project = await api.createProject({ objective: objective.trim() });
      router.push(`/projects/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  }

  return (
    <main className="page-center">
      <div className="card">
        <h1>{t.appTitle}</h1>
        <p className="subtitle">{t.appSubtitle}</p>

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="objective">{t.objectiveLabel}</label>
          <textarea
            id="objective"
            placeholder={t.objectivePlaceholder}
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            rows={4}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? t.creatingProject : t.createProject}
          </button>
        </form>
      </div>
    </main>
  );
}
