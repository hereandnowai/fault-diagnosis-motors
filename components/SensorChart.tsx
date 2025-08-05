
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SensorDataPoint } from '../types';

interface SensorChartProps {
  data: SensorDataPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-neutral p-4 border border-gray-700 rounded-lg shadow-lg">
        <p className="label font-bold text-white">{`Time: ${label}`}</p>
        {payload.map((pld: any) => (
          <p key={pld.dataKey} style={{ color: pld.color }} className="intro">
            {`${pld.name}: ${pld.value.toFixed(2)}`}
          </p>
        ))}
      </div>
    );
  }

  return null;
};

const SensorChart: React.FC<SensorChartProps> = ({ data }) => {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="time" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
          <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#E5E7EB' }} />
          <Line
            type="monotone"
            dataKey="vibration"
            stroke="#3ABFF8"
            strokeWidth={2}
            dot={false}
            name="Avg. Vibration"
          />
          <Line
            type="monotone"
            dataKey="current"
            stroke="#FBBD23"
            strokeWidth={2}
            dot={false}
            name="Current (A)"
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#F87272"
            strokeWidth={2}
            dot={false}
            name="Temp (°C)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SensorChart;
