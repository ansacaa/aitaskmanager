import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { projects } from '@/lib/db/schema';

// POST /api/projects — create a new project
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as {
    name?: string;
    objective?: string;
    description?: string;
    estimated_hours?: number;
    due_date?: string;
  };

  const { name, objective, description, estimated_hours, due_date } = body;

  if (!objective || objective.trim() === '') {
    return NextResponse.json({ error: 'objective is required' }, { status: 400 });
  }

  const projectName = name || 'New Project';

  try {
    const [project] = await db
      .insert(projects)
      .values({
        name: projectName,
        objective: objective.trim(),
        description: description ?? null,
        estimatedHours: estimated_hours ?? null,
        dueDate: due_date ?? null,
        status: 'draft',
      })
      .returning();

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
