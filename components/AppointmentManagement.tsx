import { CalendarClock, Phone, Plus, Search, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { ViewAppointment } from "./ViewAppointment";
import { API_BASE_URL } from "@/utils/config";

interface AppointmentManagementProps {
    user: User
}

interface Appointment {
    id: string;
    user: User | null;
    patientName: string,
    phone: string,
    doctor: Doctor;
    hospital: Hospital;
    appointmentDate: Date;
    timeSlot: string;
    status: string;
}

interface Doctor {
    id: string;
    name: string;
    specialization: string;
    consultationFee: string;
}

interface User {
    id: string;
    username: string;
    email: string;
    phone: string;
    role: string;
    linkedEntityId?: string
}

interface Hospital {
    id: string;
    name: string;
}

export const AppointmentManagement: React.FC<AppointmentManagementProps> = ({ user }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [limit, setLimit] = useState(10);
    const [selectedAppointment, setSelecedAppointment] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Filter data
    const filteredAppointment = appointments.filter(appointment =>
        (appointment.doctor?.name.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (appointment.doctor?.specialization.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (appointment.hospital?.name.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (appointment.status.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (appointment.user?.username.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (appointment.user?.email.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (appointment.patientName?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    // Fetching appointment data
    const fetchAppointments = (page = 1, pageSize = 10) => {
        setIsLoading(true);

        let url = `${API_BASE_URL}/appointments?page=${page}&limit=${pageSize}`;

        if (user.role === "doctor" || user.role === "hospital") {
            url += `&type=${user.role}&linkedEntityId=${user.linkedEntityId}`;
        }

        fetch(url)
            .then((res) => res.json())
            .then((data) => {
                console.log("API response: ", data);
                if (data.success && Array.isArray(data.data)) {
                    setAppointments(data.data);

                    if (data.total) {
                        setTotalPages(Math.ceil(data.total / limit));
                    } else if (data.totalPages) {
                        setTotalPages(data.totalPages);
                    } else {
                        setTotalPages(1);
                    }
                    
                }           
            })
            .catch(err => console.error("Failed to fetch appointments", err))
            .finally(() => setIsLoading(false));
    }

    useEffect(() => {
        fetchAppointments(currentPage, limit);
    }, [currentPage, limit]);

    return (
        <div className="space-y-4 sm:space-y-6">
            {/* Show View Appointment Modal */}
            {showViewModal &&
                <ViewAppointment isModalOpen={showViewModal} onClose={() => setShowViewModal(false)} selectedAppointment={selectedAppointment} />
            }

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
                    <CalendarClock className="w-6 h-6 sm:w-7 sm:h-7 mr-2 text-blue-600" />
                    Appointment Management
                </h2>
                {/* <button
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Appointment
                </button> */}
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
                
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search appointments..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">                    
                {filteredAppointment.length > 0 ? (   
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booked By</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                                    {user.role === "hoapital" &&
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hospital</th>
                                    }
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date &Time</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredAppointment.map((appointment) => (
                                    <tr key={appointment.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{appointment.user?.username}</div>
                                            <div className="text-sm font-medium text-gray-500">{appointment.user?.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{appointment.patientName}</div>
                                            {appointment.phone &&
                                                <div className="flex items-center gap-1 text-sm font-medium text-gray-500">
                                                    <Phone width={12} height={12} />
                                                    {appointment.phone}
                                                </div>
                                            }
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{appointment.doctor?.name}</div>
                                            <div className="text-sm text-gray-500">{appointment.doctor?.specialization}</div>
                                        </td>
                                        {user.role === "hoapital" &&
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{appointment.hospital?.name}</td>
                                        }
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div className="text-sm font-medium text-gray-900">{new Date(appointment.appointmentDate).toLocaleDateString()}</div>
                                            <div className="text-sm text-gray-500">{appointment.timeSlot}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <span className={`p-1 px-3 rounded-full ${appointment.status==="booked" ? 'bg-blue-100 text-blue-500' : (appointment.status==="completed") ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>{appointment.status}</span>
                                            {/* <span className="bg-green-100 p-1 px-3 text-green-500 rounded-full">completed</span>
                                            <span className="bg-red-100 p-1 px-3 text-red-500 rounded-full">cancelled</span> */}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button 
                                                onClick={() => {
                                                    setShowViewModal(true);
                                                    setSelecedAppointment(appointment.id);
                                                }}
                                                className="bg-gray-100 text-gray-600 hover:bg-gray-200 text-sm cursor-pointer px-3 py-0.5 rounded-md shadow-md"                                                
                                            >
                                                View
                                            </button>
                                            {/* <span className="px-2 text-gray-500">|</span>
                                            <button 
                                                className="text-red-600 hover:text-red-700 hover:underline cursor-pointer"                                                
                                            >
                                                Delete
                                            </button> */}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : !isLoading ? (
                    <div className="text-center py-12 bg-white">
                        <CalendarClock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500">No appointments found</p>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className='text-gray-400 text-2xl'>Loading Appointments...</p>
                    </div>
                )}
            </div>

            {/* Pagination Control */}
            {filteredAppointment.length > 0 &&
                <div className="text-gray-600 flex gap-10 justify-center items-center mt-4">
                    <button
                        className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage <= 1}
                    >
                        Prevoius
                    </button>
                    <span className="text-sm">Page {currentPage} of {totalPages}</span>
                    <button
                        className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
                        onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
                        disabled={currentPage >= totalPages}
                    >
                        Next
                    </button>
                </div>
            }
        </div>
    );
};