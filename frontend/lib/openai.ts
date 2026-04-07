import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface LLMTask {
  name: string;
  estimated_hours: number;
  dependencies: string[];
}

interface LLMResponse {
  tasks: LLMTask[];
}

async function callLLM(objective: string, locale: string): Promise<LLMResponse> {
  const prompt = `You are a project planning assistant. Break down the following project objective into concrete, actionable tasks.

Project Objective: "${objective}"

Respond ONLY with valid JSON in this exact format:
{
  "tasks": [
    {
      "name": "Task name here",
      "estimated_hours": 3,
      "dependencies": []
    }
  ]
}

Rules:
- Generate between 4 and 10 tasks.
- Each task name should be a clear, actionable step.
- estimated_hours should be a realistic number (can be a decimal).
- dependencies is an array of task names that must be completed before this task.
- Do NOT include any text outside the JSON object.
- CRITICAL: Generate the task names in the language specified by the following locale code: "${locale}".`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
  });

  const raw = response.choices[0]?.message?.content ?? '{}';
  console.log(raw);
  return JSON.parse(raw) as LLMResponse;
}

export async function generateTasksFromObjective(
  objective: string,
  locale: string = 'en'
): Promise<LLMTask[]> {
  let result: LLMResponse;

  try {
    result = await callLLM(objective, locale);
  } catch {
    console.warn('LLM call failed, retrying once...');
    result = await callLLM(objective, locale);
  }

  if (!result.tasks || !Array.isArray(result.tasks)) {
    throw new Error('LLM returned invalid task list');
  }

  return result.tasks;
}
