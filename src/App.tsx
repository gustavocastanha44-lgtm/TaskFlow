import { useState, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { FilterBar } from './components/FilterBar';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import { Auth } from './components/Auth';
import { useTasks } from './context/TaskContext';
import type { FilterType } from './context/TaskContext';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CalendarPage } from './pages/CalendarPage';
import { Loader2 } from 'lucide-react';

function TasksPage() {
  const { tasks, loading, addTask, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<FilterType>('all');

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'pending': return tasks.filter(t => !t.completed);
      case 'completed': return tasks.filter(t => t.completed);
      default: return tasks;
    }
  }, [tasks, filter]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-500" size={40} />
      </div>
    );
  }

  return (
    <main className="flex-grow max-w-3xl w-full mx-auto px-4 py-8 flex flex-col">
      <ProgressBar completed={completedCount} total={totalCount} />
      <TaskForm onAdd={addTask} />

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 mt-4 gap-4">
        <h2 className="text-xl font-bold text-slate-800">Suas Tarefas</h2>
        <FilterBar currentFilter={filter} setFilter={setFilter} />
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 border-dashed">
          <p className="text-slate-500 font-medium">Você ainda não tem tarefas.</p>
          <p className="text-sm text-slate-400 mt-1">Adicione uma tarefa acima para começar.</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 font-medium">Nenhuma tarefa encontrada neste filtro.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </main>
  );
}

function App() {
  const { user, session } = useTasks();

  if (!user && !session) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<TasksPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
