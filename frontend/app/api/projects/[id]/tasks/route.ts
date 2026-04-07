import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { tasks } from '@/lib/db/schema';
import { eq, asc } from 'drizzle-orm';

interface Params {
  params: Promise<{ id: string }>;
}

// GET /api/projects/[id]/tasks — get all tasks for a project
export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;

  try {
    const projectTasks = await db
      .select()
      .from(tasks)
      .where(eq(tasks.projectId, id))
      .orderBy(asc(tasks.createdAt));

    return NextResponse.json(projectTasks);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}
