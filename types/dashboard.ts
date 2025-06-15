import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface DashboardStats {
  totalFiles: number;
  activeUsers: number;
  storageUsed: number;
  reports: number;
}