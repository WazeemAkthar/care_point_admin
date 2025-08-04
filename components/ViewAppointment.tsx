import { API_BASE_URL } from "@/utils/config";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

interface ViewAppointmentProps {
    isModalOpen: boolean;
    selectedAppointment: string | null;
    onClose: () => void;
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
    email: string;
    consultationFee: string;
}

interface User {
    id: string;
    username: string;
    email: string;
    phone: string;
}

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
    email: string;
}

export const ViewAppointment: React.FC<ViewAppointmentProps> = ({
    isModalOpen,
    selectedAppointment,
    onClose,
}) => {

    const [appointment, setAppointment] = useState<Appointment>();

    const fetchAppointment = () => {
        fetch(`${API_BASE_URL}/appointments/${selectedAppointment}`)
            .then((res) => res.json())
            .then((data) => {
                if (data) {
                    console.log(data)
                    setAppointment(data);
                }           
            })
            .catch(err => console.error("Failed to fetch appointments", err));
    }

    useEffect(() => {
        fetchAppointment();
    }, [selectedAppointment]);

    return (
        <div className='fixed inset-0 bg-gray-400/30 backdrop-blur-md w-full h-full flex items-center justify-center z-50 p-10'>
            <div className='relative bg-white p-8 pt-6 rounded-md max-w-[450px] w-full max-h-[90vh] overflow-y-auto shadow-2xl/2 shadow-blue-100/10 border border-blue-100'>
                <div className="flex gap-2 justify-between">
                    <h1 className='text-2xl font-semibold text-black'>Appointment Information</h1>
                    <button 
                        onClick={onClose}
                        className='text-gray-400 cursor-pointer'
                    >
                        <X />
                    </button>
                </div>
                <div className="mt-5">
                    {/* Appointment Details */}
                    <div className="bg-blue-50 p-5 rounded-md pt-3">
                        <h2 className="text-lg font-semibold text-black">Appointment</h2>
                        <div className="text-sm mt-4 flex flex-col gap-2">
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Booked By</span>
                                <span>{appointment?.user?.username}</span>
                            </div>
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Booked User Email</span>
                                <span>{appointment?.user?.email}</span>
                            </div>
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Patient</span>
                                <span>{appointment?.patientName}</span>
                            </div>
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Patient's Phone</span>
                                <span>{appointment?.phone}</span>
                            </div>
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Date</span>
                                <span>{appointment?.appointmentDate && new Date(appointment.appointmentDate).toLocaleDateString()}</span>
                            </div>
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Time Slot</span>
                                <span>{appointment?.timeSlot}</span>
                            </div>
                        </div>
                    </div>

                    {/* Doctor Details */}
                    <div className="bg-blue-50 p-5 rounded-md pt-3 mt-5">
                        <h2 className="text-lg font-semibold text-black">Doctor</h2>
                        <div className="text-sm mt-4 flex flex-col gap-2">
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Name</span>
                                <span>{appointment?.doctor.name}</span>
                            </div>                            
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Email</span>
                                <span>{appointment?.doctor.email}</span>
                            </div>
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Specialization</span>
                                <span>{appointment?.doctor.specialization}</span>
                            </div>
                        </div>
                    </div>

                    {/* Hospital Details */}
                    <div className="bg-blue-50 p-5 rounded-md pt-3 mt-5">
                        <h2 className="text-lg font-semibold text-black">Hospital</h2>
                        <div className="text-sm mt-4 flex flex-col gap-2">
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Name</span>
                                <span>{appointment?.hospital.name}</span>
                            </div>                    
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Email</span>
                                <span>{appointment?.hospital.email}</span>
                            </div>        
                            <div className="text-black flex flex-wrap gap-2 justify-between">
                                <span className="text-gray-400 font-semibold">Address</span>
                                <span>
                                    {[
                                        appointment?.hospital.address.street,
                                        appointment?.hospital.address.city,
                                        appointment?.hospital.address.state,
                                        appointment?.hospital.address.zipCode,
                                        appointment?.hospital.address.country,
                                    ].filter(Boolean).join(", ")}
                                </span>
                            </div>                            
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="bg-blue-50 p-5 rounded-md pt-3 mt-5">
                        <h2 className="text-lg font-semibold text-black">Payment</h2>
                        <div className="text-sm mt-4 flex flex-col gap-2">
                            <div className="text-black flex flex-wrap gap-5 justify-between">
                                <span className="text-gray-400 font-semibold">Consultation Fee</span>
                                <span>LKR {appointment?.doctor.consultationFee}</span>
                            </div>                         
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}