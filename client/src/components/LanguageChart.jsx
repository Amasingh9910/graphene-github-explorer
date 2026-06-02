import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function LanguageChart({ repos }) {
  const counts = repos.reduce((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  const data = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, value]) => ({ name, value }));

  if (!data.length) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 mt-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Languages</h3>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={60} paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [value + ' repos', name]} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="mt-2 space-y-1">
        {data.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2 text-xs text-gray-600">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
            {item.name}
            <span className="ml-auto text-gray-400">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
