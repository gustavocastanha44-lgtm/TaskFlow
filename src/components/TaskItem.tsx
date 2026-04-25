import { useState } from 'react';
import { Trash2, Calendar as CalendarIcon, ChevronDown, ChevronUp, Plus, CheckCircle2, Circle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useTasks } from '../context/TaskContext';
import type { Task } from '../context/TaskContext';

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
  const { addSubtask, toggleSubtask, deleteSubtask } = useTasks();
  const [isExpanded, setIsExpanded] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const dateObj = new Date(task.dueDate);
  const formattedDate = isNaN(dateObj.getTime()) 
    ? 'Sem data' 
    : format(dateObj, "dd 'de' MMM", { locale: ptBR });

  const completedSubtasks = task.subtasks.filter(st => st.completed).length;
  const totalSubtasks = task.subtasks.length;

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    addSubtask(task.id, newSubtaskTitle.trim());
    setNewSubtaskTitle('');
  };

  return (
    <div 
      className={`group flex flex-col mb-3 bg-white border border-slate-100 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-200 ${
        task.completed ? 'opacity-60 bg-slate-50/50' : ''
      }`}
    >
      <div className="flex items-center gap-4 p-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox flex-shrink-0 w-6 h-6 rounded-full border-2 border-slate-300 appearance-none cursor-pointer transition-colors"
        />
        
        <div className="flex-grow min-w-0" onClick={() => setIsExpanded(!isExpanded)} style={{ cursor: 'pointer' }}>
          <div className="flex items-center gap-2">
            <h3 className={`font-semibold text-slate-800 truncate transition-all ${
              task.completed ? 'line-through text-slate-500' : ''
            }`}>
              {task.title}
            </h3>
            {totalSubtasks > 0 && (
              <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                {completedSubtasks}/{totalSubtasks}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className={`text-[10px] font-black px-2 py-0.5 rounded border tracking-wider ${categoryColors[task.category]}`}>
              {categoryLabels[task.category]}
            </span>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded border tracking-wider ${priorityColors[task.priority]}`}>
              {priorityLabels[task.priority]}
            </span>
            
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 ml-1">
              <CalendarIcon size={12} />
              <span>{formattedDate}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-slate-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg transition-all"
          >
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            aria-label="Excluir tarefa"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Subtasks Section */}
      {isExpanded && (
        <div className="px-12 pb-4 pt-0 border-t border-slate-50 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="space-y-2 mt-4">
            {task.subtasks.map(st => (
              <div key={st.id} className="flex items-center justify-between group/sub">
                <div className="flex items-center gap-3 flex-grow cursor-pointer" onClick={() => toggleSubtask(st.id, st.completed)}>
                  {st.completed ? (
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  ) : (
                    <Circle size={16} className="text-slate-300" />
                  )}
                  <span className={`text-sm ${st.completed ? 'text-slate-400 line-through' : 'text-slate-600 font-medium'}`}>
                    {st.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteSubtask(st.id)}
                  className="opacity-0 group-hover/sub:opacity-100 p-1 text-slate-300 hover:text-red-500 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}

            <form onSubmit={handleAddSubtask} className="flex items-center gap-2 mt-3">
              <input
                type="text"
                placeholder="Adicionar subtarefa..."
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                className="flex-grow bg-slate-50 border-none rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={!newSubtaskTitle.trim()}
                className="p-1.5 bg-brand-500 text-white rounded-lg disabled:opacity-30 hover:bg-brand-600 transition-all shadow-sm"
              >
                <Plus size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
