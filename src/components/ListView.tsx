import { Task, User, Status } from '../types';
import { Calendar, Flag } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../utils/cn';

interface ListViewProps {
  tasks: Task[];
  users: User[];
  onTaskClick: (task: Task) => void;
}

const statuses: Status[] = ['Todo', 'In Progress', 'In Review', 'Done'];

const priorityColors = {
  Low: 'text-blue-400',
  Medium: 'text-yellow-400',
  High: 'text-red-400',
};

const statusColors = {
  'Todo': 'bg-gray-700',
  'In Progress': 'bg-blue-500/20 border-blue-500/30',
  'In Review': 'bg-yellow-500/20 border-yellow-500/30',
  'Done': 'bg-green-500/20 border-green-500/30',
};

export function ListView({ tasks, users, onTaskClick }: ListViewProps) {
  const tasksByStatus = statuses.reduce((acc, status) => {
    acc[status] = tasks.filter((task) => task.status === status);
    return acc;
  }, {} as Record<Status, Task[]>);

  return (
    <div className="space-y-6">
      {statuses.map((status) => {
        const statusTasks = tasksByStatus[status];
        if (statusTasks.length === 0) return null;

        return (
          <div key={status} className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
            {/* Status Header */}
            <div className={cn('px-6 py-3 border-b border-gray-700', statusColors[status])}>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-100">{status}</h2>
                <span className="px-3 py-1 bg-gray-900/50 text-gray-300 text-sm rounded-full">
                  {statusTasks.length}
                </span>
              </div>
            </div>

            {/* Tasks */}
            <div className="divide-y divide-gray-700">
              {statusTasks.map((task) => {
                const user = users.find((u) => u.id === task.assigneeId);
                if (!user) return null;

                const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Done';

                return (
                  <div
                    key={task.id}
                    onClick={() => onTaskClick(task)}
                    className="px-6 py-4 hover:bg-gray-700/50 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Task Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-100 mb-1 group-hover:text-blue-400 transition-colors">
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="text-sm text-gray-400 mb-2 line-clamp-1">
                            {task.description}
                          </p>
                        )}
                        {task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {task.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-xs rounded bg-gray-700/50 text-gray-300 border border-gray-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Task Metadata */}
                      <div className="flex items-center gap-4 flex-shrink-0">
                        {/* Priority */}
                        <div className="flex items-center gap-1">
                          <Flag className={cn('w-4 h-4', priorityColors[task.priority])} />
                          <span className={cn('text-sm', priorityColors[task.priority])}>
                            {task.priority}
                          </span>
                        </div>

                        {/* Due Date */}
                        <div
                          className={cn(
                            'flex items-center gap-1 px-3 py-1 rounded-lg',
                            isOverdue
                              ? 'bg-red-500/10 text-red-400'
                              : 'bg-gray-700/50 text-gray-300'
                          )}
                        >
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">
                            {format(new Date(task.dueDate), 'MMM d, yyyy')}
                          </span>
                        </div>

                        {/* Assignee */}
                        <div className="flex items-center gap-2">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-8 h-8 rounded-full border-2 border-gray-700"
                          />
                          <span className="text-sm text-gray-300 hidden lg:inline">
                            {user.name}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {tasks.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No tasks found</p>
        </div>
      )}
    </div>
  );
}
