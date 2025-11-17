import { User, Task, Priority, Status, TaskActivity } from '../types';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Sarah Chen',
    email: 'sarah.chen@taskflow.dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: 'user-2',
    name: 'Marcus Johnson',
    email: 'marcus.j@taskflow.dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
  },
  {
    id: 'user-3',
    name: 'Elena Rodriguez',
    email: 'elena.r@taskflow.dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
  },
  {
    id: 'user-4',
    name: 'Alex Kim',
    email: 'alex.kim@taskflow.dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  {
    id: 'user-5',
    name: 'Jordan Taylor',
    email: 'jordan.t@taskflow.dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
  },
  {
    id: 'user-6',
    name: 'Priya Patel',
    email: 'priya.p@taskflow.dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
];

export const tags = [
  'frontend',
  'backend',
  'bug',
  'feature',
  'design',
  'api',
  'database',
  'performance',
  'security',
  'testing',
  'documentation',
  'devops',
  'ui/ux',
  'refactor',
  'analytics',
];

const taskTemplates = [
  // Frontend tasks
  { title: 'Implement responsive navigation menu', tags: ['frontend', 'ui/ux'], description: 'Create a mobile-friendly navigation menu with hamburger icon and smooth animations.' },
  { title: 'Build user profile page', tags: ['frontend', 'feature'], description: 'Design and implement a comprehensive user profile page with editable fields.' },
  { title: 'Fix button alignment on mobile', tags: ['frontend', 'bug'], description: 'Buttons are misaligned on screens smaller than 768px. Need to adjust CSS.' },
  { title: 'Add dark mode toggle', tags: ['frontend', 'feature'], description: 'Implement a dark mode toggle switch with persistent user preference.' },
  { title: 'Optimize image loading', tags: ['frontend', 'performance'], description: 'Implement lazy loading and image optimization for better performance.' },
  { title: 'Create reusable modal component', tags: ['frontend', 'refactor'], description: 'Build a flexible modal component that can be reused across the application.' },
  { title: 'Implement infinite scroll', tags: ['frontend', 'feature'], description: 'Add infinite scroll functionality to the feed page with loading states.' },
  { title: 'Fix form validation errors', tags: ['frontend', 'bug'], description: 'Form validation is not working correctly for email and phone number fields.' },
  { title: 'Add skeleton loading states', tags: ['frontend', 'ui/ux'], description: 'Implement skeleton screens for better perceived performance.' },
  { title: 'Refactor CSS to use Tailwind', tags: ['frontend', 'refactor'], description: 'Migrate legacy CSS to Tailwind CSS classes for consistency.' },

  // Backend tasks
  { title: 'Implement user authentication API', tags: ['backend', 'api', 'security'], description: 'Create secure authentication endpoints with JWT tokens.' },
  { title: 'Optimize database queries', tags: ['backend', 'database', 'performance'], description: 'Review and optimize slow database queries using indexes.' },
  { title: 'Build webhook integration', tags: ['backend', 'api', 'feature'], description: 'Create webhook endpoints for third-party service integrations.' },
  { title: 'Fix memory leak in worker process', tags: ['backend', 'bug'], description: 'Worker process is consuming excessive memory over time. Need to investigate and fix.' },
  { title: 'Implement rate limiting', tags: ['backend', 'api', 'security'], description: 'Add rate limiting to API endpoints to prevent abuse.' },
  { title: 'Create data export functionality', tags: ['backend', 'feature'], description: 'Allow users to export their data in CSV and JSON formats.' },
  { title: 'Add Redis caching layer', tags: ['backend', 'performance'], description: 'Implement Redis caching for frequently accessed data.' },
  { title: 'Migrate to PostgreSQL 15', tags: ['backend', 'database'], description: 'Upgrade database to PostgreSQL 15 and test compatibility.' },
  { title: 'Implement job queue system', tags: ['backend', 'feature'], description: 'Set up background job processing with Bull queue.' },
  { title: 'Fix API response time issues', tags: ['backend', 'bug', 'performance'], description: 'Some API endpoints are taking 3+ seconds to respond. Need optimization.' },

  // Testing tasks
  { title: 'Write unit tests for auth module', tags: ['testing', 'backend'], description: 'Achieve 80% code coverage for authentication module.' },
  { title: 'Add E2E tests for checkout flow', tags: ['testing', 'frontend'], description: 'Create comprehensive end-to-end tests for the checkout process.' },
  { title: 'Fix failing integration tests', tags: ['testing', 'bug'], description: 'Several integration tests are failing after recent refactor.' },
  { title: 'Implement visual regression testing', tags: ['testing', 'frontend'], description: 'Set up visual regression tests using Percy or similar tool.' },
  { title: 'Add performance testing suite', tags: ['testing', 'performance'], description: 'Create performance benchmarks and automated testing.' },

  // DevOps tasks
  { title: 'Set up CI/CD pipeline', tags: ['devops', 'feature'], description: 'Configure automated deployment pipeline with GitHub Actions.' },
  { title: 'Configure Docker containers', tags: ['devops'], description: 'Containerize application for consistent deployment across environments.' },
  { title: 'Implement monitoring and alerts', tags: ['devops', 'analytics'], description: 'Set up application monitoring with alerts for critical errors.' },
  { title: 'Automate database backups', tags: ['devops', 'database'], description: 'Create automated daily backups with retention policy.' },
  { title: 'Set up staging environment', tags: ['devops'], description: 'Configure a staging environment that mirrors production.' },

  // Documentation tasks
  { title: 'Update API documentation', tags: ['documentation', 'api'], description: 'Document new API endpoints and update examples.' },
  { title: 'Write onboarding guide', tags: ['documentation'], description: 'Create comprehensive onboarding documentation for new developers.' },
  { title: 'Document deployment process', tags: ['documentation', 'devops'], description: 'Write step-by-step deployment guide with troubleshooting tips.' },
  { title: 'Create architecture diagrams', tags: ['documentation', 'design'], description: 'Design system architecture diagrams for better understanding.' },

  // Design tasks
  { title: 'Create design system', tags: ['design', 'ui/ux'], description: 'Build a comprehensive design system with components and guidelines.' },
  { title: 'Design new landing page', tags: ['design', 'ui/ux'], description: 'Create mockups for a refreshed landing page design.' },
  { title: 'Improve accessibility', tags: ['design', 'ui/ux'], description: 'Conduct accessibility audit and implement WCAG 2.1 AA compliance.' },
  { title: 'Redesign dashboard layout', tags: ['design', 'ui/ux'], description: 'Improve dashboard UX with better information hierarchy.' },

  // Security tasks
  { title: 'Conduct security audit', tags: ['security', 'backend'], description: 'Perform comprehensive security audit of the application.' },
  { title: 'Implement 2FA', tags: ['security', 'feature'], description: 'Add two-factor authentication for enhanced security.' },
  { title: 'Fix XSS vulnerability', tags: ['security', 'bug'], description: 'Address XSS vulnerability found in user input fields.' },
  { title: 'Update dependencies', tags: ['security', 'backend'], description: 'Update all packages to fix known security vulnerabilities.' },

  // Analytics tasks
  { title: 'Implement event tracking', tags: ['analytics', 'frontend'], description: 'Add comprehensive event tracking for user behavior analysis.' },
  { title: 'Create analytics dashboard', tags: ['analytics', 'feature'], description: 'Build admin dashboard for viewing analytics and metrics.' },
  { title: 'Set up conversion funnels', tags: ['analytics'], description: 'Configure conversion tracking for key user journeys.' },

  // Refactoring tasks
  { title: 'Refactor legacy code', tags: ['refactor', 'backend'], description: 'Clean up and modernize legacy codebase sections.' },
  { title: 'Extract reusable hooks', tags: ['refactor', 'frontend'], description: 'Create custom React hooks for common patterns.' },
  { title: 'Optimize bundle size', tags: ['refactor', 'frontend', 'performance'], description: 'Reduce JavaScript bundle size through code splitting and tree shaking.' },
  { title: 'Improve error handling', tags: ['refactor', 'backend'], description: 'Standardize error handling across the application.' },
];

function getRandomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const priorities: Priority[] = ['Low', 'Medium', 'High'];
const statuses: Status[] = ['Todo', 'In Progress', 'In Review', 'Done'];

export const tasks: Task[] = [];

// Generate tasks based on templates
taskTemplates.forEach((template, index) => {
  const createdAt = getRandomDate(new Date(2024, 0, 1), new Date());
  const task: Task = {
    id: `task-${index + 1}`,
    title: template.title,
    description: template.description,
    status: getRandomElement(statuses),
    priority: getRandomElement(priorities),
    assigneeId: getRandomElement(users).id,
    tags: template.tags,
    dueDate: getRandomDate(new Date(), new Date(2025, 11, 31)),
    createdAt,
    updatedAt: getRandomDate(createdAt, new Date()),
  };
  tasks.push(task);
});

// Generate additional tasks to reach 100+
const additionalTitles = [
  'Update TypeScript to v5',
  'Implement WebSocket real-time updates',
  'Add email notifications',
  'Create admin panel',
  'Build mobile app prototype',
  'Optimize SEO metadata',
  'Implement search functionality',
  'Add file upload feature',
  'Create user roles and permissions',
  'Build chat functionality',
  'Implement calendar view',
  'Add export to PDF feature',
  'Create API rate limiting',
  'Build notification system',
  'Implement drag and drop',
  'Add multi-language support',
  'Create payment integration',
  'Build reporting dashboard',
  'Implement data visualization',
  'Add batch operations',
  'Create keyboard shortcuts',
  'Build activity feed',
  'Implement comment system',
  'Add email templates',
  'Create user analytics',
  'Build search filters',
  'Implement undo/redo',
  'Add bulk import feature',
  'Create custom themes',
  'Build integration tests',
  'Implement SSO login',
  'Add mobile responsiveness',
  'Create API versioning',
  'Build error logging',
  'Implement data encryption',
  'Add session management',
  'Create user preferences',
  'Build audit logging',
  'Implement content moderation',
  'Add GDPR compliance',
  'Create backup system',
  'Build load balancing',
  'Implement caching strategy',
  'Add health checks',
  'Create migration scripts',
  'Build CLI tools',
  'Implement GraphQL API',
  'Add real-time collaboration',
  'Create widget library',
  'Build micro-frontend architecture',
  'Implement service workers',
  'Add progressive web app features',
  'Create browser extension',
  'Build desktop app version',
  'Implement blockchain integration',
  'Add AI-powered features',
  'Create data sync mechanism',
];

additionalTitles.forEach((title) => {
  const createdAt = getRandomDate(new Date(2024, 0, 1), new Date());
  const randomTags = getRandomElements(tags, Math.floor(Math.random() * 3) + 1);

  const task: Task = {
    id: `task-${tasks.length + 1}`,
    title,
    description: `Implementation details for ${title.toLowerCase()}. This task requires careful planning and execution to ensure quality delivery.`,
    status: getRandomElement(statuses),
    priority: getRandomElement(priorities),
    assigneeId: getRandomElement(users).id,
    tags: randomTags,
    dueDate: getRandomDate(new Date(), new Date(2025, 11, 31)),
    createdAt,
    updatedAt: getRandomDate(createdAt, new Date()),
  };
  tasks.push(task);
});

// Generate recent activities
export const activities: TaskActivity[] = tasks
  .slice(0, 20)
  .map((task, index) => ({
    id: `activity-${index + 1}`,
    taskId: task.id,
    userId: task.assigneeId,
    action: getRandomElement([
      'created',
      'updated status to ' + task.status,
      'changed priority to ' + task.priority,
      'added comment',
      'updated description',
    ]),
    timestamp: getRandomDate(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), new Date()),
  }))
  .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
