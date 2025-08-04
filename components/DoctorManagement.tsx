// components/DoctorManagement.tsx
"use client";
import React, { useEffect, useState } from 'react';
import { UserCheck, Plus, Search, Edit, Trash2, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { AddDoctorModal } from './AddDoctorModal';
import { ConfirmModal } from './common/DeleteConfirmModal';
import toast from 'react-hot-toast';
import { UpdateDoctorModal } from './UpdateDoctorModal';
import { useAuth } from '@/hooks/useAuth';
import { API_BASE_URL } from '@/utils/config';

interface DoctorManagementProps {
    user: User
}

interface User {
    _id: string,
    id: string,
    role: string,
    linkedEntityId?: string
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  hospital: {
    name: string,
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
  };
  phone: string;
  email: string;
  experience: number;
  status: 'Active' | 'Inactive' | 'On Leave';
  consultationFee: string;
  availableSlots: {
    [day: string]: { from: string; }[];
  };
  patients: number;
}

export const DoctorManagement: React.FC<DoctorManagementProps> = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (doctor.hospital?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Inactive':
        return 'bg-gray-100 text-gray-800';
      case 'On Leave':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Delete a doctor
  const handleDelete = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/doctors/${selectedDoctorId}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (response.ok) {
            // Delete doctor account
            setDoctors(prev => prev.filter(doc => doc.id !== selectedDoctorId));
            setShowDeleteConfirmModal(false);
            setSelectedDoctorId(null);
            toast.success("Doctor deleted successfully");
        } else {
            console.log(data.message || "Failed to delete the doctor");
            toast.error(data.message || "Failed to delete the doctor");
        }
    } catch (error) {
        console.error("Error deleting doctor: ", error);
        toast.error(`Error deleting hospitals: ${error}`);
    }
  }

  // Fetching doctor data
  const fetchDoctors = () => {
    fetch(`${API_BASE_URL}/doctors`)
    .then((res) => res.json())
    .then((data) => {
        if (data.success && Array.isArray(data.doctors)) {
            let activeDoctors = data.doctors.filter(
                (doctor: any) => doctor.status === "Active"
            );

            if (user?.role === "hospital") {
                activeDoctors = activeDoctors.filter(
                    (doc: any) => doc.hospital.id === user?.linkedEntityId
                );
            }
            setDoctors(activeDoctors);
        }
        // console.log(data.doctors)
        
    })
    .catch(err => console.error("Failed to fetch doctors", err))
    .finally(() => setIsLoading(false));
  }

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Add Doctor Modal */}
      {showAddModal && (
        <AddDoctorModal isModalOpen={showAddModal} onClose={() => setShowAddModal(false)} onSuccess={fetchDoctors} />
      )}

      {/* Update Doctor Modal */}
      {showUpdateModal && (
        <UpdateDoctorModal isModalOpen={showAddModal} onClose={() => setShowUpdateModal(false)} selectedDoctorId={selectedDoctorId} onSuccess={fetchDoctors} />
      )}

      {/* Delete Confirm Modal */}
      {showDeleteConfirmModal && (
        <ConfirmModal 
            isOpen={showDeleteConfirmModal}  
            message='Are you sure you want to delete this doctor?'
            onConfirm={handleDelete}
            onCancel={() => {
                setShowDeleteConfirmModal(false)
                setSelectedDoctorId(null)
            }}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
          <UserCheck className="w-6 h-6 sm:w-7 sm:h-7 mr-2 text-blue-600" />
          Doctor Management
        </h2>
        <button
          onClick={() => {
            setShowAddModal(true)
            console.log(showAddModal)
        }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Doctor
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="">All Specialties</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Emergency Medicine">Emergency Medicine</option>
            <option value="Orthopedics">Orthopedics</option>
          </select>
        </div>
      </div>

      {/* Doctor Cards - Mobile Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="p-4 sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{doctor.name}</h3>
                  <p className="text-sm text-blue-600 font-medium mb-2">{doctor.specialization}</p>
                  {/* <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(doctor.status)}`}>
                    {doctor.status}
                  </span> */}
                </div>
                <div className="flex space-x-2">
                  <button 
                    className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    onClick={() => {
                        setShowUpdateModal(true)
                        setSelectedDoctorId(doctor.id)
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    onClick={() => {
                        setShowDeleteConfirmModal(true)
                        setSelectedDoctorId(doctor.id)
                        console.log(doctor.id)
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">
                    {doctor.hospital?.name || ""}
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>{doctor.phone}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">{doctor.email}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                  <div>
                    {doctor.availableSlots && Object.entries(doctor.availableSlots).map(([day, slots]) => (
                        <div key={day}>
                            <strong>{day}:</strong>{" "}
                            {slots.map((time) => `From ${time}`).join(", ")}
                        </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{doctor.experience}</p>
                  <p className="text-xs text-gray-500">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{doctor.patients}</p>
                  <p className="text-xs text-gray-500">Current Patients</p>
                </div>
              </div> */}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {(filteredDoctors.length === 0 && !isLoading) && (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
          <UserCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No doctors found matching your search.</p>
        </div>
      )}

      {/* Loading Data */}
      {isLoading && (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
          <p className='text-gray-400 text-2xl'>Loading Doctors...</p>
        </div>
      )}
    </div>
  );
};