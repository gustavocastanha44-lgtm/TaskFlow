interface BarItem {
  label: string;
  value: number;
  total: number;
  color: string;
}

interface BarChartProps {
  title: string;
  items: BarItem[];
}

export function BarChart({ title, items }: BarChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <h3 className="font-bold text-slate-800 mb-5">{title}</h3>
      <div className="space-y-4">
        {items.map((item) => {
          const pct = item.total === 0 ? 0 : Math.round((item.value / item.total) * 100);
          return (
            <div key={item.label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-700">{item.label}</span>
                <span className="text-slate-500">{item.value} tarefas</span>
              </div>
              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
