
import React from 'react';
import type { MotorData } from '../types';
import { Thermometer, Zap, Waves, Cpu } from 'lucide-react';

interface StatusSummaryProps {
  data: MotorData | null;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Healthy': return 'text-success';
        case 'Warning': return 'text-warning';
        case 'Critical': return 'text-error';
        default: return 'text-gray-400';
    }
}

const InfoCard: React.FC<{ icon: React.ReactNode, label: string, value: string | number, unit: string, isPulsing?: boolean }> = ({ icon, label, value, unit, isPulsing = false }) => (
    <div className="bg-base-300 p-4 rounded-lg flex items-center gap-4">
        <div className={`p-3 rounded-full bg-neutral ${isPulsing ? 'animate-pulse-fast' : ''}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-xl font-bold text-white">{value} <span className="text-sm font-normal">{unit}</span></p>
        </div>
    </div>
);

const StatusSummary: React.FC<StatusSummaryProps> = ({ data }) => {
  if (!data) {
    return <div className="text-center p-8">Loading summary...</div>;
  }

  const statusColor = getStatusColor(data.status);

  return (
    <div>
        <div className="flex justify-between items-start mb-4">
            <div>
                <h2 className="text-xl font-bold text-white">Status Summary</h2>
                <p className={`text-2xl font-bold ${statusColor}`}>{data.status}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-gray-400">Remaining Useful Life (RUL)</p>
                <p className="text-2xl font-bold text-info">{data.rul.toFixed(0)} <span className="text-base font-normal">hours</span></p>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <InfoCard icon={<Thermometer className="text-error" />} label="Temperature" value={data.temperature.toFixed(1)} unit="°C" isPulsing={data.fault.affectedParameters.includes('temperature')} />
            <InfoCard icon={<Zap className="text-warning" />} label="Current" value={data.current.toFixed(2)} unit="A" isPulsing={data.fault.affectedParameters.includes('current')} />
            <InfoCard icon={<Waves className="text-info" />} label="Avg. Vibration" value={((data.vibration.x + data.vibration.y + data.vibration.z) / 3).toFixed(2)} unit="m/s²" isPulsing={data.fault.affectedParameters.includes('vibration')} />
        </div>

        {data.fault.type !== 'None' && (
            <div className="mt-6 bg-base-300 p-4 rounded-lg">
                 <h3 className="font-bold text-lg text-error">Active Fault: {data.fault.type} ({data.fault.severity})</h3>
                 <p className="text-gray-300 mt-1"><span className="font-semibold">Recommendation: </span>{data.fault.recommendation}</p>
            </div>
        )}
    </div>
  );
};

export default StatusSummary;
