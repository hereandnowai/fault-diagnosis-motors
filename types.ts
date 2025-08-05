
export interface VibrationData {
  x: number;
  y: number;
  z: number;
}

export interface MotorState {
  healthScore: number;
  status: 'Healthy' | 'Warning' | 'Critical' | 'Offline';
  vibration: VibrationData;
  current: number;
  temperature: number;
  rul: number; // Remaining Useful Life in hours
}

export interface Fault {
  id: string;
  timestamp: string;
  type: 'Bearing Fault' | 'Rotor Imbalance' | 'Stator Winding Fault' | 'Overheating' | 'None';
  severity: 'Low' | 'Medium' | 'High' | 'None';
  recommendation: string;
  affectedParameters: string[];
}

export interface MotorData extends MotorState {
  fault: Omit<Fault, 'id' | 'timestamp'>;
}

export interface SensorDataPoint {
  time: string;
  vibration: number;
  current: number;
  temperature: number;
}

export interface Alert {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error';
}
