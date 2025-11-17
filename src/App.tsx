import { useState } from 'react';
import { TaskBoard } from './pages/TaskBoard';
import { Dashboard } from './pages/Dashboard';
import { LayoutDashboard, Kanban } from 'lucide-react';
import { cn } from './utils/cn';

type Page = 'tasks' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('tasks');

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Kanban className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-100">TaskFlow</h1>
                <p className="text-xs text-gray-400">Project Management</p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-700 p-1 rounded-lg">
              <button
                onClick={() => setCurrentPage('tasks')}
                className={cn(
                  'px-4 py-2 rounded-md flex items-center gap-2 transition-all',
                  currentPage === 'tasks'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-300 hover:text-gray-100'
                )}
              >
                <Kanban className="w-4 h-4" />
                <span className="hidden sm:inline">Tasks</span>
              </button>
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={cn(
                  'px-4 py-2 rounded-md flex items-center gap-2 transition-all',
                  currentPage === 'dashboard'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-300 hover:text-gray-100'
                )}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {currentPage === 'tasks' ? <TaskBoard /> : <Dashboard />}
      </div>
    </div>
  );
}

export default App;
