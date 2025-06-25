import { X } from "lucide-react";
import React, { useState } from "react"

interface AddDoctorModalProps {
    isModalOpen: boolean;
    onClose: () => void;
}

interface formData {
    name: string;
    specialization: string;
    hospital: string;
    email: string;
    phone: string;
    availableDays: string[];
}

export const AddDoctorModal: React.FC<AddDoctorModalProps> = ({
    isModalOpen,
    onClose
}) => {

    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const [availableDays, setAvailableDays] = useState<string[]>([]);

    const selectDay = (day: string) => {
        setAvailableDays(prev => 
            prev.includes(day)
            ? prev.filter(d => d !== day)
            : [...prev, day]
        );
    };

    return (
        <div className='fixed inset-0 bg-gray-400/30 backdrop-blur-md w-full h-full flex items-center justify-center z-50 p-10'>
            <div className='relative bg-white p-20 rounded-md w-fit max-h-[90vh] overflow-y-auto shadow-2xl/2 shadow-blue-100/10 border border-blue-100'>
                <button 
                    className='absolute text-gray-400 cursor-pointer top-4 right-4'
                    onClick={onClose}
                >
                    <X />
                </button>

                <h1 className='text-3xl font-semibold text-black'>Add Doctor's Information</h1>

                <form action="" className='text-gray-300 mt-5 max-w-[400px] w-full'>
                    <div className="flex flex-col gap-3">
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Name</label>
                            <input type="text" name="name" id="name" placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Specialization</label>
                            <input type="text" name="name" id="name" placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Email</label>
                            <input type="text" name="name" id="name" placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Phone</label>
                            <input type="text" name="name" id="name" placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Hospital</label>
                            <input type="text" name="name" id="name" placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Available Days</label>
                            <div className="flex flex-wrap gap-2 mt-1 justify-center items-center">
                                {weekdays.map(day => (
                                    <button 
                                        key={day}
                                        type="button"
                                        onClick={() => selectDay(day)}
                                        className={`px-4 py-1 rounded-full border transition ${availableDays.includes(day) ? "bg-blue-400 text-white border-blue-400" : "bg-blue-100 text-blue-400 border-blue-400"}`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}