import { db } from './db';
import { projects, tasks } from './db/schema';
import { eq } from 'drizzle-orm';
import { generateTasksFromObjective } from './openai';
import type { Task } from './db/schema/tasks';

export async function generatePlan(projectId: string, locale: string = 'en'): Promise<Task[]> {
  // 1. Fetch project from DB
  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, projectId))
    .limit(1);

  if (!project) {
    throw new Error(`Project ${projectId} not found`);
  }

  // 2. Call LLM to generate tasks
  const llmTasks = await generateTasksFromObjective(project.objective, locale);

  // 3. Insert tasks into DB
  const insertedTasks: Task[] = [];

  for (let i = 0; i < llmTasks.length; i++) {
    const t = llmTasks[i];
    const [task] = await db
      .insert(tasks)
      .values({
        projectId,
        name: t.name,
        objective: `Complete task: ${t.name}`,
        estimatedHours: t.estimated_hours ?? null,
        status: 'pending',
        position: i + 1,
      })
      .returning();
    insertedTasks.push(task);
  }

  // 4. Update project status to active
  await db
    .update(projects)
    .set({ status: 'active' })
    .where(eq(projects.id, projectId));

  return insertedTasks;
}
