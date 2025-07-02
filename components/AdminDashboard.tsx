// components/AdminDashboard.tsx
"use client";
import React, { JSX, useState } from 'react';
import { Home, FileText, Users, Settings, Building2, UserCheck, CalendarClock } from 'lucide-react';
import { User } from '@/types/auth';
import { MenuItem } from '@/types/dashboard';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { DashboardStats } from './DashboardStats';
import { HospitalManagement } from './HospitalManagement';
import { DoctorManagement } from './DoctorManagement';
import { UserManagement } from './UserManagement';
import { AppointmentManagement } from './AppointmentManagement';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'hospitals', label: 'Hospital Management', icon: Building2 },
    { id: 'doctors', label: 'Doctor Management', icon: UserCheck },
    { id: 'files', label: 'File Management', icon: FileText },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'appointments', label: 'Appointment Management', icon: CalendarClock },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const dashboardStats = {
    totalFiles: 245,
    activeUsers: 18,
    storageUsed: 65,
    reports: 12,
    hospitals: 8,
    doctors: 42
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const renderContent = (): JSX.Element => {
    switch (activeTab) {
      case 'hospitals':
        return <HospitalManagement />;
      case 'doctors':
        return <DoctorManagement />;
      case 'files':
        return (
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">File Management</h2>
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
              <p className="text-gray-600">File management interface would go here...</p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <FileText className="w-8 h-8 text-blue-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Documents</h3>
                  <p className="text-sm text-gray-600">Manage patient documents</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <FileText className="w-8 h-8 text-green-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Reports</h3>
                  <p className="text-sm text-gray-600">View medical reports</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <FileText className="w-8 h-8 text-purple-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Archives</h3>
                  <p className="text-sm text-gray-600">Access archived files</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'users':
        return (
            <UserManagement />
        );
      case 'appointments':
        return (
            <AppointmentManagement />
        )
      case 'settings':
        return (
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Email Notifications</span>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">SMS Alerts</span>
                    <input type="checkbox" className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Auto Backup</span>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Session Timeout (minutes)</label>
                    <input 
                      type="number" 
                      defaultValue="30"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Two-Factor Authentication</span>
                    <input type="checkbox" className="toggle" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard Overview</h2>
            <DashboardStats />
            
            {/* Recent Activity */}
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">New hospital registration: Lanka Medical Center</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Dr. Sarah Johnson joined the system</p>
                    <p className="text-xs text-gray-500">4 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">System backup completed successfully</p>
                    <p className="text-xs text-gray-500">6 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        onLogout={onLogout} 
        onToggleSidebar={toggleSidebar}
      />

      <div className="flex">
        <Sidebar 
          menuItems={menuItems}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:ml-0">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};