export interface Translations {
  // Home page
  appTitle: string;
  appSubtitle: string;
  objectiveLabel: string;
  objectivePlaceholder: string;
  createProject: string;
  creatingProject: string;

  // Project page
  loadingProject: string;
  projectNotFound: string;
  backToHome: string;
  newProject: string;
  generatePlan: string;
  generating: string;
  tasks: string;
  noTasksYet: string;
  noTasksYetBold: string;
  noTasksYetSuffix: string;
  aiGenerating: string;
  estimatedHours: string;

  // Language switcher
  language: string;
}

const en: Translations = {
  // Home page
  appTitle: 'AI Task Manager',
  appSubtitle: 'Describe your project and the AI will generate a task plan for you.',
  objectiveLabel: 'Project Objective',
  objectivePlaceholder: 'e.g. Build a personal finance tracker web app with dashboards and expense categorisation',
  createProject: 'Create Project',
  creatingProject: 'Creating project\u2026',

  // Project page
  loadingProject: 'Loading project\u2026',
  projectNotFound: 'Project not found.',
  backToHome: '\u2190 Back to Home',
  newProject: '\u2190 New Project',
  generatePlan: 'Generate Plan',
  generating: 'Generating\u2026',
  tasks: 'Tasks',
  noTasksYet: 'No tasks yet. Click ',
  noTasksYetBold: 'Generate Plan',
  noTasksYetSuffix: ' to let the AI create a plan for you.',
  aiGenerating: '\ud83e\udd16 Asking AI to plan your project. This may take a few seconds\u2026',
  estimatedHours: 'h estimated',

  // Language switcher
  language: 'Language',
};

export default en;
