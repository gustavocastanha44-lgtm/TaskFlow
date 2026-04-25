import type { User, Session } from '@supabase/supabase-js';

export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'study';
export type FilterType = 'all' | 'pending' | 'completed';

export interface Subtask {
  id: string;
  task_id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string;
  createdAt: string;
  subtasks: Subtask[];
}

export interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  user: User | null;
  session: Session | null;
  addTask: (title: string, priority: Priority, category: Category, dueDate: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  addSubtask: (taskId: string, title: string) => Promise<void>;
  toggleSubtask: (subtaskId: string, currentStatus: boolean) => Promise<void>;
  deleteSubtask: (subtaskId: string) => Promise<void>;
  refreshTasks: () => Promise<void>;
  signOut: () => Promise<void>;
}
