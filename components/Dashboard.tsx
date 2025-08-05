
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { fetchMotorData } from '../services/geminiService';
import type { MotorData, SensorDataPoint, Fault, Alert } from '../types';
import { SENSOR_DATA_HISTORY_LENGTH, FAULT_LOG_MAX_LENGTH, ALERTS_MAX_LENGTH, HEALTH_THRESHOLDS } from '../constants';
import HealthScoreGauge from './HealthScoreGauge';
import SensorChart from './SensorChart';
import StatusSummary from './StatusSummary';
import FaultLog from './FaultLog';
import AlertsPanel from './AlertsPanel';
import { WifiOff, FileText } from 'lucide-react';

const generatePDFReport = (motorData: MotorData | null, faultLog: Fault[], sensorHistory: SensorDataPoint[]) => {
  alert("PDF report generation is a premium feature. This is a placeholder.");
  console.log("Generating PDF Report with data:", { motorData, faultLog, sensorHistory });
};


const Dashboard: React.FC = () => {
  const [motorData, setMotorData] = useState<MotorData | null>(null);
  const [sensorHistory, setSensorHistory] = useState<SensorDataPoint[]>([]);
  const [faultLog, setFaultLog] = useState<Fault[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Use a ref to provide the latest motor data to the fetch interval, avoiding stale closures.
  const motorDataRef = useRef(motorData);
  motorDataRef.current = motorData;

  const addAlert = useCallback((message: string, type: 'info' | 'warning' | 'error') => {
    setAlerts(prevAlerts => {
      const newAlert: Alert = {
        id: new Date().toISOString() + Math.random(),
        timestamp: new Date().toLocaleString(),
        message,
        type,
      };
      return [newAlert, ...prevAlerts].slice(0, ALERTS_MAX_LENGTH);
    });
  }, []);

  const processData = useCallback((data: MotorData) => {
    if (data.status !== 'Offline') {
      const now = new Date();
      const newSensorPoint: SensorDataPoint = {
        time: now.toLocaleTimeString(),
        vibration: parseFloat(((data.vibration.x + data.vibration.y + data.vibration.z) / 3).toFixed(2)),
        current: data.current,
        temperature: data.temperature,
      };
      setSensorHistory(prev => [...prev.slice(-SENSOR_DATA_HISTORY_LENGTH + 1), newSensorPoint]);
      
      setFaultLog(prevFaultLog => {
        if (data.fault.type !== 'None' && (prevFaultLog.length === 0 || prevFaultLog[0].type !== data.fault.type || prevFaultLog[0].severity !== data.fault.severity)) {
          const newFault: Fault = {
            id: now.toISOString(),
            timestamp: now.toLocaleString(),
            ...data.fault,
          };
          addAlert(`New fault detected: ${data.fault.type} (${data.fault.severity})`, 'error');
          return [newFault, ...prevFaultLog].slice(0, FAULT_LOG_MAX_LENGTH);
        }
        return prevFaultLog;
      });
    }

    setMotorData(prevMotorData => {
      if (data.status !== 'Offline') {
        if(data.healthScore < HEALTH_THRESHOLDS.CRITICAL && (prevMotorData?.healthScore ?? 100) >= HEALTH_THRESHOLDS.CRITICAL) {
          addAlert(`Health score dropped to critical level: ${data.healthScore}%`, 'error');
        } else if (data.healthScore < HEALTH_THRESHOLDS.WARNING && (prevMotorData?.healthScore ?? 100) >= HEALTH_THRESHOLDS.WARNING) {
          addAlert(`Health score dropped to warning level: ${data.healthScore}%`, 'warning');
        }
      }
      return data;
    });
    
    setIsLoading(false);
  }, [addAlert]);
  
  useEffect(() => {
    const fetchData = async () => {
       const newData = await fetchMotorData(motorDataRef.current ?? undefined);
       processData(newData);
    };
    
    // Initial fetch
    fetchData();

    // Fetch new data at a slower rate to avoid hitting API rate limits.
    const interval = setInterval(fetchData, 60000); // Fetch new data every 60 seconds
    
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount; dependencies are stable.

  const memoizedHealthScoreGauge = useMemo(() => (
    <HealthScoreGauge score={motorData?.healthScore ?? 0} />
  ), [motorData?.healthScore]);
  
  const memoizedSensorChart = useMemo(() => (
     <SensorChart data={sensorHistory} />
  ), [sensorHistory]);

  const memoizedStatusSummary = useMemo(() => (
    <StatusSummary data={motorData} />
  ), [motorData]);

  const memoizedFaultLog = useMemo(() => (
    <FaultLog faults={faultLog} />
  ), [faultLog]);
  
  const memoizedAlertsPanel = useMemo(() => (
    <AlertsPanel alerts={alerts} />
  ), [alerts]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-gray-400">
         <svg className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg">Initializing Diagnostics AI...</p>
        <p>Please wait while we connect to the motor simulation.</p>
      </div>
    );
  }
  
  if (motorData?.status === 'Offline') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-gray-400 bg-base-200 p-8 rounded-lg shadow-xl">
         <WifiOff className="h-16 w-16 text-error" />
        <h2 className="mt-4 text-3xl font-bold text-error">Connection Lost</h2>
        <p className="mt-2 text-lg">Could not retrieve data from the diagnostics server.</p>
        <p className="text-sm">{motorData.fault.recommendation}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Motor #1: MT-75AX</h1>
        <button 
          onClick={() => generatePDFReport(motorData, faultLog, sensorHistory)}
          className="btn btn-primary bg-primary text-secondary font-bold hover:bg-opacity-80 transition-all duration-300 flex items-center gap-2"
        >
          <FileText size={18} />
          Generate Report
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-base-200 p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center">
          {memoizedHealthScoreGauge}
        </div>
        <div className="lg:col-span-2 bg-base-200 p-6 rounded-2xl shadow-lg">
          {memoizedStatusSummary}
        </div>
      </div>

      <div className="bg-base-200 p-4 sm:p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-white">Real-Time Sensor Data</h2>
        {memoizedSensorChart}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-base-200 p-6 rounded-2xl shadow-lg">
            {memoizedFaultLog}
        </div>
        <div className="bg-base-200 p-6 rounded-2xl shadow-lg">
            {memoizedAlertsPanel}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
