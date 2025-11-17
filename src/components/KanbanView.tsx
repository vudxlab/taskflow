import { useState } from 'react';
import { Task, User, Status } from '../types';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import { cn } from '../utils/cn';

interface KanbanViewProps {
  tasks: Task[];
  users: User[];
  onTaskClick: (task: Task) => void;
  onTaskStatusChange: (taskId: string, newStatus: Status) => void;
  onCreateTask: (status: Status) => void;
}

const statuses: Status[] = ['Todo', 'In Progress', 'In Review', 'Done'];

const statusColors = {
  'Todo': 'border-t-gray-500',
  'In Progress': 'border-t-blue-500',
  'In Review': 'border-t-yellow-500',
  'Done': 'border-t-green-500',
};

interface DroppableColumnProps {
  status: Status;
  tasks: Task[];
  users: User[];
  onTaskClick: (task: Task) => void;
  onCreateTask: () => void;
}

function DroppableColumn({
  status,
  tasks,
  users,
  onTaskClick,
  onCreateTask,
}: DroppableColumnProps) {
  const [isOver, setIsOver] = useState(false);

  return (
    <div
      data-status={status}
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={() => setIsOver(false)}
      className={cn(
        'flex flex-col h-full bg-gray-800/50 rounded-lg border-t-4 transition-all',
        statusColors[status],
        isOver && 'bg-gray-700/50 ring-2 ring-blue-500/50'
      )}
    >
      {/* Column Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-semibold text-gray-100">{status}</h2>
          <span className="px-2 py-0.5 bg-gray-700 text-gray-300 text-sm rounded-full">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={onCreateTask}
          className="w-full mt-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Tasks */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {tasks.map((task) => {
          const user = users.find((u) => u.id === task.assigneeId);
          if (!user) return null;

          return (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('taskId', task.id);
                e.dataTransfer.effectAllowed = 'move';
              }}
            >
              <TaskCard task={task} user={user} onClick={() => onTaskClick(task)} />
            </div>
          );
        })}
        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No tasks</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function KanbanView({
  tasks,
  users,
  onTaskClick,
  onTaskStatusChange,
  onCreateTask,
}: KanbanViewProps) {
  const tasksByStatus = statuses.reduce((acc, status) => {
    acc[status] = tasks.filter((task) => task.status === status);
    return acc;
  }, {} as Record<Status, Task[]>);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const newStatus = (e.currentTarget as HTMLDivElement).dataset.status as Status;
    if (taskId && newStatus) {
      onTaskStatusChange(taskId, newStatus);
    }
  };

  return (
    <div className="h-full">
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full"
        onDrop={handleDrop}
      >
        {statuses.map((status) => (
          <DroppableColumn
            key={status}
            status={status}
            tasks={tasksByStatus[status]}
            users={users}
            onTaskClick={onTaskClick}
            onCreateTask={() => onCreateTask(status)}
          />
        ))}
      </div>
    </div>
  );
}
