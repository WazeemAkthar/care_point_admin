// components/HospitalManagement.tsx
"use client";
import React, { useEffect, useState } from 'react';
import { Building2, Plus, Search, Edit, Trash2, MapPin, Phone, Mail, FormInput, X } from 'lucide-react';
import { AddHospitalModal } from './AddHospitalModal';
import { ConfirmModal } from './common/DeleteConfirmModal';
import toast from 'react-hot-toast';
import { UpdateHopitalModal } from './UpdateHopitalModal';

interface Hospital {
  id: string;
  name: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  phoneNumber: string;
  email: string;
  type: 'General' | 'Specialty' | 'Emergency';
  status: 'Active' | 'Inactive';
  beds: number;
  specialties: string[];
  isActive: Boolean;
  capacity: {
    totalBeds: number;
    availableBeds: number;
    emergencyBeds: number;
    icuBeds: number;
  };
};

export const HospitalManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | null>(null);

  // Mock data
//   const hospitals: Hospital[] = [
//     {
//       id: 1,
//       name: 'City General Hospital',
//       address: '123 Main St, Colombo',
//       phone: '+94 11 123 4567',
//       email: 'info@citygeneral.lk',
//       type: 'General',
//       status: 'Active',
//       beds: 250,
//     },
//     {
//       id: 2,
//       name: 'Heart Care Center',
//       address: '456 Health Ave, Kandy',
//       phone: '+94 81 987 6543',
//       email: 'contact@heartcare.lk',
//       type: 'Specialty',
//       status: 'Active',
//       beds: 100,
//     },
//     {
//       id: 3,
//       name: 'Emergency Medical Center',
//       address: '789 Emergency Rd, Galle',
//       phone: '+94 91 555 0123',
//       email: 'emergency@emc.lk',
//       type: 'Emergency',
//       status: 'Active',
//       beds: 75,
//     },
//   ];

  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.address.street.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.address.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.address.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.address.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  console.log(filteredHospitals)

  // Delete a hospital
  const handleDelete = async () => {
    try {
        const response = await fetch(`http://localhost:5000/api/hospitals/${selectedHospitalId}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (response.ok) {
            // Remove deleted hospital from the list
            setHospitals(prev => prev.filter(h => h.id !== selectedHospitalId));
            setShowDeleteConfirmModal(false);
            setSelectedHospitalId(null);
            toast.success("Hospital deleted successfully");
        } else {
            console.error(data.message || "Failed to delete the hospital");
        }
    } catch (error) {
        console.error("Error deleting hospital: ", error);
    }
  }

  // Fetching hospital data
  const fetchHospitals = () => {
    fetch("http://localhost:5000/api/hospitals")
    .then((res) => res.json())
    .then((data) => {
        if (data.success && Array.isArray(data.hospitals)) {
            const activeHospitals = data.hospitals.filter(
                (hospital: any) => hospital.isActive === true
            );
            // console.log(data.hospitals)
            setHospitals(activeHospitals || []);
        } else {
            console.log("Unexpected API response");
        }
    })
    .catch(err => console.error("Failed to fetch hospitals", err));
  }

  useEffect(() => {
    fetchHospitals();
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6">
        {/* Add hospitals modal */}
        {showAddModal && (
            <AddHospitalModal isModalOpen={showAddModal} onClose={() => setShowAddModal(false)} onSuccess={fetchHospitals} />
        )}

        {/* Update hospital modal */}
        {showUpdateModal && (
            <UpdateHopitalModal isModalOpen={showUpdateModal} onClose={() => setShowUpdateModal(false)} selectedHospitalId={selectedHospitalId} onSuccess={fetchHospitals} />
        )}

        {/* Modal to confirm deleting a hospital */}
        <ConfirmModal 
            isOpen={showDeleteConfirmModal} 
            message='Are you sure you want to delete this hospital?'
            onConfirm={handleDelete}
            onCancel={() => {
                setShowDeleteConfirmModal(false)
                setSelectedHospitalId(null)
            }}
        />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
          <Building2 className="w-6 h-6 sm:w-7 sm:h-7 mr-2 text-blue-600" />
          Hospital Management
        </h2>
        <button
          onClick={() => {
            setShowAddModal(true)
            console.log(showAddModal)
        }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Hospital
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search hospitals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="">All Types</option>
            <option value="General">General</option>
            <option value="Specialty">Specialty</option>
            <option value="Emergency">Emergency</option>
          </select>
        </div>
      </div>

      {/* Hospital Cards - Mobile Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {filteredHospitals.map((hospital, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="p-4 sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{hospital.name}</h3>
                  {/* <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    hospital.type === 'General' ? 'bg-blue-100 text-blue-800' :
                    hospital.type === 'Specialty' ? 'bg-purple-100 text-purple-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {hospital.type}
                  </span>  */}

                  {/* Specialties */}
                  <div className='flex flex-wrap gap-3'>
                    {hospital.specialties.map((specialty, index) => (
                        <span 
                            key={index}
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                hospital.type === 'General' ? 'bg-blue-100 text-blue-800' :
                                hospital.type === 'Specialty' ? 'bg-purple-100 text-purple-800' :
                                'bg-red-100 text-red-800'}`
                            }       
                        >
                            {specialty}
                        </span>
                    ))}
                  </div>
                  
                </div>
                <div className="flex space-x-2">
                  <button 
                    className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    onClick={() => {
                        setShowUpdateModal(true)
                        setSelectedHospitalId(hospital.id)
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    onClick={() => {
                        setShowDeleteConfirmModal(true)
                        setSelectedHospitalId(hospital.id)
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">
                    {[
                        hospital.address.street,
                        hospital.address.city,
                        hospital.address.state,
                        hospital.address.zipCode,
                        hospital.address.country,
                    ].filter(Boolean).join(", ")}
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>{hospital.phoneNumber}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">{hospital.email}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm">
                  <span className="text-gray-500">Beds: </span>
                  <span className="font-medium text-gray-900">{hospital.capacity.totalBeds}</span>
                </div>
                {/* <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  hospital.isActive === true ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {hospital.isActive ? 'Active' : 'Inactive'}
                </span> */}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredHospitals.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
          <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No hospitals found matching your search.</p>
        </div>
      )}

      
    </div>
  );
};