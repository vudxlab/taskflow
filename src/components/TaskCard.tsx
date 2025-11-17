import { Task, User } from '../types';
import { Calendar, Flag } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../utils/cn';

interface TaskCardProps {
  task: Task;
  user: User;
  onClick: () => void;
  isDragging?: boolean;
}

const priorityColors = {
  Low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  High: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export function TaskCard({ task, user, onClick, isDragging }: TaskCardProps) {
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Done';

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-gray-800 rounded-lg p-4 cursor-pointer transition-all duration-200',
        'border border-gray-700 hover:border-gray-600 hover:shadow-lg hover:shadow-gray-900/50',
        isDragging && 'opacity-50 rotate-2',
        'group'
      )}
    >
      {/* Title */}
      <h3 className="font-medium text-gray-100 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-gray-400 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-md bg-gray-700/50 text-gray-300 border border-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Priority and Due Date */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className={cn(
            'flex items-center gap-1 px-2 py-1 text-xs rounded-md border',
            priorityColors[task.priority]
          )}
        >
          <Flag className="w-3 h-3" />
          <span>{task.priority}</span>
        </div>

        <div
          className={cn(
            'flex items-center gap-1 px-2 py-1 text-xs rounded-md',
            isOverdue
              ? 'bg-red-500/10 text-red-400 border border-red-500/20'
              : 'bg-gray-700/50 text-gray-300 border border-gray-600'
          )}
        >
          <Calendar className="w-3 h-3" />
          <span>{format(new Date(task.dueDate), 'MMM d')}</span>
        </div>
      </div>

      {/* Assignee */}
      <div className="flex items-center gap-2">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-6 h-6 rounded-full border-2 border-gray-700"
        />
        <span className="text-xs text-gray-400">{user.name}</span>
      </div>
    </div>
  );
}
