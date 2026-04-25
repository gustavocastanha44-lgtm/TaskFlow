import { CheckSquare, BarChart2, Calendar, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

export function Header() {
  const { signOut } = useTasks();
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-brand-500/10 text-brand-600'
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-brand-500 p-2 rounded-lg text-white shadow-sm shadow-brand-200">
            <CheckSquare size={20} strokeWidth={2.5} />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-800">TaskFlow</h1>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            <CheckSquare size={16} /> Tarefas
          </NavLink>
          <NavLink to="/analytics" className={navLinkClass}>
            <BarChart2 size={16} /> Análises
          </NavLink>
          <NavLink to="/calendar" className={navLinkClass}>
            <Calendar size={16} /> Calendário
          </NavLink>
        </nav>

        <button 
          onClick={signOut}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-red-500 transition-colors"
        >
          <LogOut size={16} />
          <span className="hidden md:inline">Sair</span>
        </button>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex border-t border-slate-100 px-4 py-2 gap-1">
        <NavLink to="/" end className={({ isActive }) => `flex-1 flex flex-col items-center gap-1 py-1 text-xs font-medium rounded-lg transition-colors ${isActive ? 'text-brand-600' : 'text-slate-500'}`}>
          <CheckSquare size={18} /> Tarefas
        </NavLink>
        <NavLink to="/analytics" className={({ isActive }) => `flex-1 flex flex-col items-center gap-1 py-1 text-xs font-medium rounded-lg transition-colors ${isActive ? 'text-brand-600' : 'text-slate-500'}`}>
          <BarChart2 size={18} /> Análises
        </NavLink>
        <NavLink to="/calendar" className={({ isActive }) => `flex-1 flex flex-col items-center gap-1 py-1 text-xs font-medium rounded-lg transition-colors ${isActive ? 'text-brand-600' : 'text-slate-500'}`}>
          <Calendar size={18} /> Calendário
        </NavLink>
      </div>
    </header>
  );
}
