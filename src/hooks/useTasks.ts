import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'study';
export type FilterType = 'all' | 'pending' | 'completed';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string; // ISO format string
  createdAt: string;
}

const STORAGE_KEY = '@todo-premium:tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar do localStorage na inicialização
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse tasks', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Salvar no localStorage sempre que tasks mudar
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (title: string, priority: Priority, category: Category, dueDate: string) => {
    const newTask: Task = {
      id: uuidv4(),
      title,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask
  };
}
