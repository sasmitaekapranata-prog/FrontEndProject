import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

// Data untuk Pengeluaran
const data = [
  { name: 'Mon', value: 150 },
  { name: 'Tue', value: 200 },
  { name: 'Wes', value: 125 },
  { name: 'Thu', value: 50 },
  { name: 'Fri', value: 135 },
  { name: 'Sat', value: 170 },
  { name: 'Sun', value: 250 },
];

const Insightpengeluaran = () => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-10 p-6">
      {/* Tombol Header */}
      <div className="flex justify-center mb-8">
        <button className="px-12 py-3 bg-blue-50 border-2 border-blue-600 rounded-xl font-bold text-lg text-gray-800 shadow-sm">
          Pengeluaran
        </button>
      </div>

      {/* Chart Container */}
      <div className="bg-blue-50 border border-blue-200 rounded-3xl p-8 shadow-sm">
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#000', fontWeight: 'bold'}} />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tickFormatter={(value) => `${value}Rb`} 
                ticks={[50, 100, 150, 200, 250]}
                tick={{fill: '#000', fontWeight: 'bold'}}
              />
              {/* Warna bar disesuaikan agar tetap selaras dengan tema */}
              <Bar 
                dataKey="value" 
                fill="#e0e7ff" 
                stroke="#4f46e5" 
                strokeWidth={2} 
                radius={[10, 10, 0, 0]} 
                barSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Insightpengeluaran;