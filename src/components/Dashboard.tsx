import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { PainterCard } from './PainterStyles';
import { useApp } from '../context/AppContext';

const DATA = [
  { name: 'Class I', count: 45, efficiency: 98 },
  { name: 'Class II', count: 32, efficiency: 85 },
  { name: 'Class III', count: 18, efficiency: 70 },
  { name: 'Export', count: 12, efficiency: 95 },
];

const COLORS = ['#3b82f6', '#fbbf24', '#ef4444', '#10b981'];

export function Dashboard() {
  const { language } = useApp();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <PainterCard className="h-[400px]">
        <h3 className="text-xl font-bold mb-6">{language === 'ZH' ? '申請類別分佈' : 'Application Distribution'}</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={DATA}
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="count"
            >
              {DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </PainterCard>

      <PainterCard className="h-[400px]">
        <h3 className="text-xl font-bold mb-6">{language === 'ZH' ? '引擎判定效能 (%)' : 'Engine Efficiency (%)'}</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={DATA}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="name" fontSize={12} tick={{ fill: 'currentColor' }} />
            <YAxis fontSize={12} tick={{ fill: 'currentColor' }} />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
            <Bar dataKey="efficiency" radius={[4, 4, 0, 0]}>
               {DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </PainterCard>
    </div>
  );
}
