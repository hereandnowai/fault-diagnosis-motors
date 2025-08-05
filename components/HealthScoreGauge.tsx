import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { HEALTH_THRESHOLDS } from '../constants';

interface HealthScoreGaugeProps {
  score: number;
}

const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({ score }) => {
  const getColor = (value: number) => {
    if (value < HEALTH_THRESHOLDS.CRITICAL) return '#F87272'; // error
    if (value < HEALTH_THRESHOLDS.WARNING) return '#FFDF00'; // warning (brand primary)
    return '#36D399'; // success
  };
  
  const color = getColor(score);
  const data = [{ value: score }];

  return (
    <div className="w-full h-64 sm:h-72 flex flex-col items-center justify-center">
      <h2 className="text-xl font-bold text-white mb-2">Health Score</h2>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="70%"
          outerRadius="90%"
          barSize={30}
          data={data}
          startAngle={180}
          endAngle={0}
          cy="75%"
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: 'rgba(255, 255, 255, 0.1)' }}
            dataKey="value"
            angleAxisId={0}
            fill={color}
            cornerRadius={15}
            className="transition-all duration-500"
          />
          <text
            x="50%"
            y="75%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-white text-5xl font-bold"
          >
            {`${score}%`}
          </text>
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HealthScoreGauge;