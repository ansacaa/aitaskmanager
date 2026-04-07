import { NextRequest, NextResponse } from 'next/server';
import { generatePlan } from '@/lib/agentService';

interface Params {
  params: Promise<{ id: string }>;
}

// POST /api/projects/[id]/plan — generate task plan via LLM
export async function POST(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const locale = _req.headers.get('accept-language') || 'en';

  if (!id) {
    return NextResponse.json({ error: 'Invalid project id' }, { status: 400 });
  }

  try {
    const tasks = await generatePlan(id, locale);
    return NextResponse.json(tasks, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate plan' }, { status: 500 });
  }
}
