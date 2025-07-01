// components/DashboardStats.tsx
"use client";
import React, { useEffect, useState } from 'react';
import { FileText, Users, HardDrive, ClipboardList, Building2, UserCheck } from 'lucide-react';

interface DashboardStatsProps {
  stats: {
    totalFiles: number;
    activeUsers: number;
    storageUsed: number;
    reports: number;
    hospitals: number;
    doctors: number;
  };
}

interface DashboardStatsData {
    totalFiles: number;
    activeUsers: number;
    storageUsed: number;
    reports: number;
    hospitals: number;
    doctors: number;
}

export const DashboardStats: React.FC = () => {
    const [stats, setStats] = useState<DashboardStatsData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    // Fetch dashboard stats
    const fetchDashboardStats = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/dashboard");
            const data = await res.json();

            if (data.success && data.stats) {
                setStats(data.stats);
            } else {
                console.error("Unexpected API response", data);
            }
        } catch (err) {
            console.error("Failed to fetch dashboard stats", err);
        } finally {
            setLoading(false);
        }
};

    useEffect(() => {
        fetchDashboardStats();
    });

    if (loading || !stats) {
        return <p className="text-gray-500 text-center mt-10">Loading dashboard stats...</p>;
    }

  const statItems = [
    {
      title: 'Total Files',
      value: stats.totalFiles || 0,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      icon: FileText,
    },
    {
      title: 'Active Users',
      value: stats.activeUsers || 0,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      icon: Users,
    },
    {
      title: 'Storage Used',
      value: `${stats.storageUsed || 0}%`,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      icon: HardDrive,
    },
    {
      title: 'Reports',
      value: stats.reports || 0,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      icon: ClipboardList,
    },
    {
      title: 'Hospitals',
      value: stats.hospitals || 0,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      icon: Building2,
    },
    {
      title: 'Doctors',
      value: stats.doctors || 0,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      icon: UserCheck,
    },
  ];

  

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4 sm:gap-6">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <div key={index} className={`bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100 ${item.bgColor} hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-md ${item.bgColor}`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">{item.title}</h3>
            <p className={`text-2xl sm:text-3xl font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        );
      })}
    </div>
  );
};