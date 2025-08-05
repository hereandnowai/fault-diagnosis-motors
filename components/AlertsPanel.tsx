
import React from 'react';
import type { Alert } from '../types';
import { Info, AlertTriangle, XCircle, Bell } from 'lucide-react';

interface AlertsPanelProps {
  alerts: Alert[];
}

const getAlertStyles = (type: 'info' | 'warning' | 'error') => {
    switch(type) {
        case 'error': return { icon: <XCircle className="text-error" />, color: 'border-l-error' };
        case 'warning': return { icon: <AlertTriangle className="text-warning" />, color: 'border-l-warning' };
        default: return { icon: <Info className="text-info" />, color: 'border-l-info' };
    }
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-white">Notifications</h2>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-400 flex flex-col items-center">
             <Bell className="w-12 h-12 opacity-70 mb-2"/>
            <p>No new notifications.</p>
            <p className="text-sm">System alerts will appear here.</p>
          </div>
        ) : (
          alerts.map((alert) => {
            const { icon, color } = getAlertStyles(alert.type);
            return (
              <div key={alert.id} className={`bg-base-300 p-3 rounded-lg border-l-4 ${color} transition-all duration-300`}>
                <div className="flex items-center gap-3">
                    {icon}
                    <div>
                        <p className="text-white text-sm">{alert.message}</p>
                        <p className="text-xs text-gray-500">{alert.timestamp}</p>
                    </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;
