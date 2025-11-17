import { useState } from 'react';
import { Task, ViewMode, Status } from '../types';
import { useTaskManager } from '../hooks/useTaskManager';
import { KanbanView } from '../components/KanbanView';
import { ListView } from '../components/ListView';
import { TaskModal } from '../components/TaskModal';
import { CreateTaskModal } from '../components/CreateTaskModal';
import { FilterPanel } from '../components/FilterPanel';
import { LayoutGrid, List } from 'lucide-react';
import { cn } from '../utils/cn';

export function TaskBoard() {
  const {
    tasks,
    users,
    filters,
    setFilters,
    updateTaskStatus,
    updateTask,
    createTask,
    deleteTask,
  } = useTaskManager();

  const [viewMode, setViewMode] = useState<ViewMode>('kanban');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [createModalStatus, setCreateModalStatus] = useState<Status | null>(null);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };

  const handleCreateTask = (status: Status) => {
    setCreateModalStatus(status);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-100">Task Board</h1>
            <p className="text-sm text-gray-400 mt-1">
              {tasks.length} task{tasks.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 bg-gray-700 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('kanban')}
              className={cn(
                'px-4 py-2 rounded-md flex items-center gap-2 transition-all',
                viewMode === 'kanban'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-300 hover:text-gray-100'
              )}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'px-4 py-2 rounded-md flex items-center gap-2 transition-all',
                viewMode === 'list'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-300 hover:text-gray-100'
              )}
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <FilterPanel users={users} filters={filters} onFiltersChange={setFilters} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-6">
        {viewMode === 'kanban' ? (
          <KanbanView
            tasks={tasks}
            users={users}
            onTaskClick={handleTaskClick}
            onTaskStatusChange={updateTaskStatus}
            onCreateTask={handleCreateTask}
          />
        ) : (
          <div className="h-full overflow-y-auto">
            <ListView
              tasks={tasks}
              users={users}
              onTaskClick={handleTaskClick}
            />
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedTask && (
        <TaskModal
          task={selectedTask}
          users={users}
          onClose={() => setSelectedTask(null)}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      )}

      {createModalStatus && (
        <CreateTaskModal
          users={users}
          initialStatus={createModalStatus}
          onClose={() => setCreateModalStatus(null)}
          onCreate={(newTask) => {
            createTask(newTask);
            setCreateModalStatus(null);
          }}
        />
      )}
    </div>
  );
}
