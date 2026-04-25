import { useMemo } from 'react';
import { ClipboardList, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { StatCard } from '../components/StatCard';
import { BarChart } from '../components/BarChart';
import { DonutChart } from '../components/DonutChart';

export function AnalyticsPage() {
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length;

    const byCategory = {
      work: tasks.filter(t => t.category === 'work').length,
      personal: tasks.filter(t => t.category === 'personal').length,
      study: tasks.filter(t => t.category === 'study').length,
    };

    const byPriority = {
      high: tasks.filter(t => t.priority === 'high').length,
      medium: tasks.filter(t => t.priority === 'medium').length,
      low: tasks.filter(t => t.priority === 'low').length,
    };

    return { total, completed, pending, highPriority, byCategory, byPriority };
  }, [tasks]);

  const completedPct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Análises</h2>
        <p className="text-slate-500 text-sm mt-1">Um panorama completo das suas tarefas e produtividade.</p>
      </div>

      {/* Cards de métricas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<ClipboardList size={22} />}
          label="Total de Tarefas"
          value={stats.total}
          sub="cadastradas"
          color="text-slate-500"
        />
        <StatCard
          icon={<CheckCircle2 size={22} />}
          label="Concluídas"
          value={stats.completed}
          sub={`${completedPct}% do total`}
          color="text-emerald-500"
        />
        <StatCard
          icon={<Clock size={22} />}
          label="Pendentes"
          value={stats.pending}
          sub="aguardando ação"
          color="text-amber-500"
        />
        <StatCard
          icon={<AlertTriangle size={22} />}
          label="Alta Prioridade"
          value={stats.highPriority}
          sub="ainda pendentes"
          color="text-red-500"
        />
      </div>

      {/* Gráficos */}
      <div className="grid md:grid-cols-2 gap-6">
        <BarChart
          title="Tarefas por Categoria"
          items={[
            { label: 'Trabalho', value: stats.byCategory.work, total: stats.total, color: 'bg-indigo-500' },
            { label: 'Pessoal', value: stats.byCategory.personal, total: stats.total, color: 'bg-pink-500' },
            { label: 'Estudo', value: stats.byCategory.study, total: stats.total, color: 'bg-sky-500' },
          ]}
        />

        <DonutChart
          title="Distribuição por Prioridade"
          items={[
            { label: 'Alta', value: stats.byPriority.high, color: '#ef4444', bgColor: 'bg-red-500' },
            { label: 'Média', value: stats.byPriority.medium, color: '#f59e0b', bgColor: 'bg-amber-500' },
            { label: 'Baixa', value: stats.byPriority.low, color: '#10b981', bgColor: 'bg-emerald-500' },
          ]}
        />
      </div>

      {/* Estado vazio */}
      {stats.total === 0 && (
        <div className="mt-8 text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
          <p className="text-slate-500 font-medium">Nenhuma tarefa encontrada.</p>
          <p className="text-sm text-slate-400 mt-1">Crie algumas tarefas na aba Tarefas para ver as análises aqui.</p>
        </div>
      )}
    </main>
  );
}
