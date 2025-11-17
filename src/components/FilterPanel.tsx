import { User, Filters, Priority } from '../types';
import { Search, X, Filter } from 'lucide-react';
import { cn } from '../utils/cn';
import { tags as availableTags } from '../data/mockData';
import { useState } from 'react';

interface FilterPanelProps {
  users: User[];
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

const priorities: Priority[] = ['Low', 'Medium', 'High'];

export function FilterPanel({ users, filters, onFiltersChange }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAuthor = (userId: string) => {
    const newAuthors = filters.authors.includes(userId)
      ? filters.authors.filter((id) => id !== userId)
      : [...filters.authors, userId];
    onFiltersChange({ ...filters, authors: newAuthors });
  };

  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onFiltersChange({ ...filters, tags: newTags });
  };

  const togglePriority = (priority: Priority) => {
    const newPriorities = filters.priorities.includes(priority)
      ? filters.priorities.filter((p) => p !== priority)
      : [...filters.priorities, priority];
    onFiltersChange({ ...filters, priorities: newPriorities });
  };

  const clearFilters = () => {
    onFiltersChange({
      authors: [],
      tags: [],
      priorities: [],
      search: '',
    });
  };

  const hasActiveFilters =
    filters.authors.length > 0 ||
    filters.tags.length > 0 ||
    filters.priorities.length > 0 ||
    filters.search.length > 0;

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-gray-100 font-medium"
        >
          <Filter className="w-5 h-5" />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
              {filters.authors.length + filters.tags.length + filters.priorities.length}
            </span>
          )}
        </button>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-gray-400 hover:text-gray-300 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Expandable Filters */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-gray-700 pt-4">
          {/* Authors */}
          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-2">Authors</h3>
            <div className="space-y-2">
              {users.map((user) => (
                <label
                  key={user.id}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-700/50 p-2 rounded"
                >
                  <input
                    type="checkbox"
                    checked={filters.authors.includes(user.id)}
                    onChange={() => toggleAuthor(user.id)}
                    className="rounded border-gray-600 text-blue-500 focus:ring-blue-500"
                  />
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="text-sm text-gray-300">{user.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Priorities */}
          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-2">Priority</h3>
            <div className="flex gap-2">
              {priorities.map((priority) => (
                <button
                  key={priority}
                  onClick={() => togglePriority(priority)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-lg border transition-all',
                    filters.priorities.includes(priority)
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

          {/* Tags */}
          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-lg border transition-all',
                    filters.tags.includes(tag)
                      ? 'bg-blue-500 border-blue-400 text-white'
                      : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-600'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
