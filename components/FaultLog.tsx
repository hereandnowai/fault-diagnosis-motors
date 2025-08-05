
import React from 'react';
import type { Fault } from '../types';
import { AlertTriangle, ShieldCheck, ShieldAlert } from 'lucide-react';

interface FaultLogProps {
  faults: Fault[];
}

const getSeverityStyles = (severity: 'Low' | 'Medium' | 'High' | 'None') => {
    switch(severity) {
        case 'High': return { icon: <AlertTriangle className="text-error" />, color: 'border-l-error' };
        case 'Medium': return { icon: <ShieldAlert className="text-warning" />, color: 'border-l-warning' };
        case 'Low': return { icon: <ShieldAlert className="text-info" />, color: 'border-l-info' };
        default: return { icon: <ShieldCheck className="text-success" />, color: 'border-l-success' };
    }
}

const FaultLog: React.FC<FaultLogProps> = ({ faults }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-white">Fault History</h2>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {faults.length === 0 ? (
          <div className="text-center py-8 text-gray-400 flex flex-col items-center">
            <ShieldCheck className="w-12 h-12 text-success opacity-70 mb-2"/>
            <p>No faults detected in recent history.</p>
            <p className="text-sm">The motor is operating within normal parameters.</p>
          </div>
        ) : (
          faults.map((fault) => {
              const { icon, color } = getSeverityStyles(fault.severity);
              return (
                <div key={fault.id} className={`bg-base-300 p-3 rounded-lg border-l-4 ${color} transition-all duration-300`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {icon}
                        <div>
                          <p className="font-bold text-white">{fault.type}</p>
                          <p className="text-xs text-gray-400">{fault.timestamp}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-gray-300">{fault.severity}</span>
                    </div>
                </div>
              );
          })
        )}
      </div>
    </div>
  );
};

export default FaultLog;
