import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Category, Priority } from '../context/TaskContext';

interface TaskFormProps {
  onAdd: (title: string, priority: Priority, category: Category, dueDate: string) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('work');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd(title.trim(), priority, category, dueDate);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-grow">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="O que você precisa fazer?"
            className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-slate-700 placeholder:text-slate-400 font-medium"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap md:flex-nowrap">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="h-12 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm font-medium text-slate-600 flex-grow md:flex-grow-0"
          >
            <option value="work">Trabalho</option>
            <option value="personal">Pessoal</option>
            <option value="study">Estudo</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="h-12 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm font-medium text-slate-600 flex-grow md:flex-grow-0"
          >
            <option value="low">Baixa</option>
            <option value="medium">Média</option>
            <option value="high">Alta</option>
          </select>
          
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="h-12 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-sm font-medium text-slate-600 flex-grow md:flex-grow-0"
          />
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className="h-12 px-6 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:hover:bg-brand-500 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors flex-shrink-0 mt-2 md:mt-0 w-full md:w-auto"
        >
          <Plus size={18} />
          <span className="inline md:hidden lg:inline">Adicionar</span>
        </button>
      </div>
    </form>
  );
}
