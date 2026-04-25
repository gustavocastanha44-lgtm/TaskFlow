interface DonutSlice {
  label: string;
  value: number;
  color: string;
  bgColor: string;
}

interface DonutChartProps {
  title: string;
  items: DonutSlice[];
}

export function DonutChart({ title, items }: DonutChartProps) {
  const total = items.reduce((s, i) => s + i.value, 0);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  let cumulativePct = 0;

  const slices = items.map((item) => {
    const pct = total === 0 ? 0 : item.value / total;
    const dashArray = pct * circumference;
    const dashOffset = circumference * (1 - cumulativePct);
    cumulativePct += pct;
    return { ...item, dashArray, dashOffset, pct };
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <h3 className="font-bold text-slate-800 mb-5">{title}</h3>
      <div className="flex items-center gap-6">
        <div className="flex-shrink-0 relative">
          <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
            <circle cx="70" cy="70" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="16" />
            {total === 0 ? (
              <circle cx="70" cy="70" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="16" />
            ) : (
              slices.map((slice) => (
                <circle
                  key={slice.label}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth="16"
                  strokeDasharray={`${slice.dashArray} ${circumference - slice.dashArray}`}
                  strokeDashoffset={-slice.dashOffset + circumference}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              ))
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-slate-800">{total}</span>
            <span className="text-xs text-slate-400">total</span>
          </div>
        </div>

        <div className="space-y-3 flex-grow">
          {items.map((item) => {
            const pct = total === 0 ? 0 : Math.round((item.value / total) * 100);
            return (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${item.bgColor}`} />
                  <span className="text-sm text-slate-700 font-medium">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-800">{item.value}</span>
                  <span className="text-xs text-slate-400">({pct}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
