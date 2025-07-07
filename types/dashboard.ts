// types/dashboard.ts
import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  roles: string[];
}

export interface DashboardStats {
  totalFiles: number;
  activeUsers: number;
  storageUsed: number;
  reports: number;
  hospitals: number;
  doctors: number;
}

export interface Hospital {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  type: 'General' | 'Specialty' | 'Emergency';
  status: 'Active' | 'Inactive';
  beds: number;
  established?: Date;
  departments?: string[];
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  hospital: string;
  hospitalId: number;
  phone: string;
  email: string;
  experience: number;
  status: 'Active' | 'Inactive' | 'On Leave';
  schedule: string;
  patients: number;
  qualifications?: string[];
  consultationFee?: number;
}