import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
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

interface TaskContextType {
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

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchTasks = useCallback(async () => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      // Fetching tasks with their subtasks in one go
      const { data, error } = await supabase
        .from('tasks')
        .select('*, subtasks(*)')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const mappedTasks: Task[] = (data || []).map(t => ({
        id: t.id,
        user_id: t.user_id,
        title: t.title,
        completed: t.completed,
        priority: t.priority as Priority,
        category: t.category as Category,
        dueDate: t.due_date || '',
        createdAt: t.created_at,
        subtasks: t.subtasks || []
      }));

      setTasks(mappedTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user, fetchTasks]);

  const addTask = async (title: string, priority: Priority, category: Category, dueDate: string) => {
    if (!user) return;
    try {
      const { error } = await supabase
        .from('tasks')
        .insert([{ 
          title, 
          priority, 
          category, 
          due_date: dueDate || null,
          user_id: user.id
        }]);
      if (error) throw error;
      await fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const toggleTask = async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ completed: !task.completed })
        .eq('id', id);
      if (error) throw error;
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const addSubtask = async (taskId: string, title: string) => {
    try {
      const { error } = await supabase
        .from('subtasks')
        .insert([{ task_id: taskId, title, completed: false }]);
      if (error) throw error;
      await fetchTasks();
    } catch (error) {
      console.error('Error adding subtask:', error);
    }
  };

  const toggleSubtask = async (subtaskId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('subtasks')
        .update({ completed: !currentStatus })
        .eq('id', subtaskId);
      if (error) throw error;
      
      setTasks(prev => prev.map(task => ({
        ...task,
        subtasks: task.subtasks.map(st => st.id === subtaskId ? { ...st, completed: !currentStatus } : st)
      })));
    } catch (error) {
      console.error('Error toggling subtask:', error);
    }
  };

  const deleteSubtask = async (subtaskId: string) => {
    try {
      const { error } = await supabase
        .from('subtasks')
        .delete()
        .eq('id', subtaskId);
      if (error) throw error;
      
      setTasks(prev => prev.map(task => ({
        ...task,
        subtasks: task.subtasks.filter(st => st.id !== subtaskId)
      })));
    } catch (error) {
      console.error('Error deleting subtask:', error);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <TaskContext.Provider value={{ 
      tasks, 
      loading, 
      user, 
      session,
      addTask, 
      toggleTask, 
      deleteTask, 
      addSubtask,
      toggleSubtask,
      deleteSubtask,
      refreshTasks: fetchTasks,
      signOut
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
