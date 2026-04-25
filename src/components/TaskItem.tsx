import { Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Task } from '../hooks/useTasks';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  high: 'bg-red-50 text-red-600 border-red-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  low: 'bg-emerald-50 text-emerald-600 border-emerald-200',
};

const priorityLabels = {
  high: 'ALTA',
  medium: 'MÉDIA',
  low: 'BAIXA',
};

const categoryColors = {
  work: 'bg-indigo-50 text-indigo-600 border-indigo-200',
  personal: 'bg-pink-50 text-pink-600 border-pink-200',
  study: 'bg-sky-50 text-sky-600 border-sky-200',
};

const categoryLabels = {
  work: 'TRABALHO',
  personal: 'PESSOAL',
  study: 'ESTUDO',
};

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  // Ajuste para lidar com datas invalidas ou nulls de forma segura
  const dateObj = new Date(task.dueDate);
  const formattedDate = isNaN(dateObj.getTime()) 
    ? 'Sem data' 
    : format(dateObj, "dd 'de' MMM", { locale: ptBR });

  return (
    <div 
      className={`group flex items-center gap-4 p-4 mb-3 bg-white border border-slate-100 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-200 ${
        task.completed ? 'opacity-60 bg-slate-50/50' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="task-checkbox flex-shrink-0 w-6 h-6 rounded-full border-2 border-slate-300 appearance-none cursor-pointer transition-colors"
      />
      
      <div className="flex-grow min-w-0">
        <h3 className={`font-medium text-slate-800 truncate transition-all ${
          task.completed ? 'line-through text-slate-500' : ''
        }`}>
          {task.title}
        </h3>
        
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${categoryColors[task.category]}`}>
            {categoryLabels[task.category]}
          </span>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${priorityColors[task.priority]}`}>
            {priorityLabels[task.priority]}
          </span>
          
          <div className="flex items-center gap-1 text-xs font-medium text-slate-500 ml-2">
            <CalendarIcon size={14} />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 p-2 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all focus:opacity-100"
        aria-label="Excluir tarefa"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
