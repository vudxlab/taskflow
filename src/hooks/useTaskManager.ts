import { useState, useMemo } from 'react';
import { Task, Status, Filters } from '../types';
import { tasks as initialTasks, users, activities } from '../data/mockData';

export function useTaskManager() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filters, setFilters] = useState<Filters>({
    authors: [],
    tags: [],
    priorities: [],
    search: '',
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filters.authors.length > 0 && !filters.authors.includes(task.assigneeId)) {
        return false;
      }
      if (filters.tags.length > 0 && !filters.tags.some(tag => task.tags.includes(tag))) {
        return false;
      }
      if (filters.priorities.length > 0 && !filters.priorities.includes(task.priority)) {
        return false;
      }
      if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [tasks, filters]);

  const updateTaskStatus = (taskId: string, newStatus: Status) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus, updatedAt: new Date() }
          : task
      )
    );
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, ...updates, updatedAt: new Date() }
          : task
      )
    );
  };

  const createTask = (newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const task: Task = {
      ...newTask,
      id: `task-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTasks((prevTasks) => [...prevTasks, task]);
    return task;
  };

  const deleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    users,
    activities,
    filters,
    setFilters,
    updateTaskStatus,
    updateTask,
    createTask,
    deleteTask,
  };
}
