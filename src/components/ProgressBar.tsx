interface ProgressBarProps {
  completed: number;
  total: number;
}

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Seu Progresso</h2>
          <p className="text-sm text-slate-500">Você concluiu {completed} de {total} tarefas</p>
        </div>
        <div className="text-3xl font-bold text-brand-500">
          {percentage}%
        </div>
      </div>
      
      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-brand-500 transition-all duration-1000 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
