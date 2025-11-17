import { useState, useEffect } from 'react';
import { Task, User, Status, Priority } from '../types';
import { X, Calendar, User as UserIcon, Flag, Tag, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../utils/cn';
import { tags as availableTags } from '../data/mockData';

interface TaskModalProps {
  task: Task;
  users: User[];
  onClose: () => void;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
}

const statuses: Status[] = ['Todo', 'In Progress', 'In Review', 'Done'];
const priorities: Priority[] = ['Low', 'Medium', 'High'];

export function TaskModal({ task, users, onClose, onUpdate, onDelete }: TaskModalProps) {
  const [editedTask, setEditedTask] = useState(task);
  const [showTagDropdown, setShowTagDropdown] = useState(false);

  useEffect(() => {
    setEditedTask(task);
  }, [task]);

  const handleSave = () => {
    onUpdate(task.id, editedTask);
    onClose();
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
      onClose();
    }
  };

  const toggleTag = (tag: string) => {
    setEditedTask((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-gray-100">Edit Task</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title
            </label>
            <input
              type="text"
              value={editedTask.title}
              onChange={(e) =>
                setEditedTask({ ...editedTask, title: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Description
            </label>
            <textarea
              value={editedTask.description}
              onChange={(e) =>
                setEditedTask({ ...editedTask, description: e.target.value })
              }
              rows={4}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Status
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setEditedTask({ ...editedTask, status })}
                  className={cn(
                    'px-4 py-2 rounded-lg border transition-all',
                    editedTask.status === status
                      ? 'bg-blue-500 border-blue-400 text-white'
                      : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-600'
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Flag className="w-4 h-4" />
              Priority
            </label>
            <div className="grid grid-cols-3 gap-2">
              {priorities.map((priority) => (
                <button
                  key={priority}
                  onClick={() => setEditedTask({ ...editedTask, priority })}
                  className={cn(
                    'px-4 py-2 rounded-lg border transition-all',
                    editedTask.priority === priority
                      ? priority === 'High'
                        ? 'bg-red-500 border-red-400 text-white'
                        : priority === 'Medium'
                        ? 'bg-yellow-500 border-yellow-400 text-white'
                        : 'bg-blue-500 border-blue-400 text-white'
                      : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-600'
                  )}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>

          {/* Assignee */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <UserIcon className="w-4 h-4" />
              Assignee
            </label>
            <select
              value={editedTask.assigneeId}
              onChange={(e) =>
                setEditedTask({ ...editedTask, assigneeId: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Due Date
            </label>
            <input
              type="date"
              value={format(new Date(editedTask.dueDate), 'yyyy-MM-dd')}
              onChange={(e) =>
                setEditedTask({
                  ...editedTask,
                  dueDate: new Date(e.target.value),
                })
              }
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Tags
            </label>
            <div className="relative">
              <button
                onClick={() => setShowTagDropdown(!showTagDropdown)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 text-left"
              >
                {editedTask.tags.length > 0
                  ? `${editedTask.tags.length} tags selected`
                  : 'Select tags'}
              </button>
              {showTagDropdown && (
                <div className="absolute z-10 w-full mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-60 overflow-y-auto">
                  {availableTags.map((tag) => (
                    <label
                      key={tag}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={editedTask.tags.includes(tag)}
                        onChange={() => toggleTag(tag)}
                        className="rounded border-gray-600 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-gray-300">{tag}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            {editedTask.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {editedTask.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs rounded-md bg-gray-700 text-gray-300 border border-gray-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-700">
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors"
          >
            Delete Task
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
