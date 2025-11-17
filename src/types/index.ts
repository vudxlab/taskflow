export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Todo' | 'In Progress' | 'In Review' | 'Done';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assigneeId: string;
  tags: string[];
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskActivity {
  id: string;
  taskId: string;
  userId: string;
  action: string;
  timestamp: Date;
}

export type ViewMode = 'kanban' | 'list';

export interface Filters {
  authors: string[];
  tags: string[];
  priorities: Priority[];
  search: string;
}
