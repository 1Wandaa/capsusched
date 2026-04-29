export type ViewType = 'login' | 'spec' | 'dashboard' | 'scheduler' | 'faculty' | 'rooms' | 'subjects' | 'users' | 'conflicts' | 'settings' | 'reports';

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'user';
  email: string;
  avatar?: string;
}

export interface Room {
  id: string;
  name: string;
  type: string;
  capacity: number;
  building: string;
}

export interface Faculty {
  id: string;
  name: string;
  department: string;
  maxHours: number;
  status: string;
  subjects: string[];
}

export interface Subject {
  id: string;
  name: string;
  units: number;
  type: string;
  department: string;
}

export interface Block {
  id: number;
  title: string;
  faculty: string;
  room: string;
  day: string;
  start: string;
  duration: number;
  color: string;
}

export interface MetricCardConfig {
  title: string;
  value: string | number;
  trend: number;
  icon: any;
}

