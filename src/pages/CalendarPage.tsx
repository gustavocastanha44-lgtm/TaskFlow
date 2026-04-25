import { useState, useMemo } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isSameDay, isToday, addMonths, subMonths
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { TaskItem } from '../components/TaskItem';

export function CalendarPage() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const tasksForDay = (day: Date) =>
    tasks.filter(t => t.dueDate && isSameDay(new Date(t.dueDate), day));

  const selectedDayTasks = selectedDay ? tasksForDay(selectedDay) : [];

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Calendário</h2>
        <p className="text-slate-500 text-sm mt-1">Visualize suas tarefas organizadas por data de vencimento.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
        {/* Header do calendário */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800 capitalize">
            {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentMonth(m => subMonths(m, 1))}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
              aria-label="Mês anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setCurrentMonth(new Date())}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-brand-600 hover:bg-brand-500/10 transition-colors"
            >
              Hoje
            </button>
            <button
              onClick={() => setCurrentMonth(m => addMonths(m, 1))}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
              aria-label="Próximo mês"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Cabeçalho dos dias da semana */}
        <div className="grid grid-cols-7 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-xs font-semibold text-slate-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Grade de dias */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map(day => {
            const dayTasks = tasksForDay(day);
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isSelected = selectedDay ? isSameDay(day, selectedDay) : false;
            const dayIsToday = isToday(day);

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDay(isSelected ? null : day)}
                className={`
                  relative flex flex-col items-center p-1.5 rounded-xl min-h-[52px] text-sm transition-all duration-150
                  ${!isCurrentMonth ? 'opacity-30' : ''}
                  ${isSelected ? 'bg-brand-500 text-white shadow-md' : dayIsToday ? 'bg-brand-500/10 text-brand-600' : 'hover:bg-slate-100 text-slate-700'}
                `}
              >
                <span className={`font-semibold text-sm leading-tight ${dayIsToday && !isSelected ? 'font-bold' : ''}`}>
                  {format(day, 'd')}
                </span>

                {/* Dots de tarefas */}
                {dayTasks.length > 0 && (
                  <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                    {dayTasks.slice(0, 3).map(t => (
                      <span
                        key={t.id}
                        className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' :
                          t.priority === 'high' ? 'bg-red-400' :
                          t.priority === 'medium' ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                      />
                    ))}
                    {dayTasks.length > 3 && (
                      <span className={`text-[9px] font-bold ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                        +{dayTasks.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Painel de tarefas do dia selecionado */}
      {selectedDay && (
        <div className="mt-6">
          <h3 className="font-bold text-slate-800 mb-4 capitalize">
            Tarefas em {format(selectedDay, "dd 'de' MMMM", { locale: ptBR })}
          </h3>
          {selectedDayTasks.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-200">
              <p className="text-slate-500 font-medium">Nenhuma tarefa para este dia.</p>
            </div>
          ) : (
            <div>
              {selectedDayTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
