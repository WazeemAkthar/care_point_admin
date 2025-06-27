// components/AddDoctorModal.tsx
"use client"
import { X } from "lucide-react";
import React, { useEffect, useState } from "react"
import { Dropdown } from "./common/Dropdown";
import toast from "react-hot-toast";

interface UpdateDoctorModalProps {
    isModalOpen: boolean;
    onClose: () => void;
    selectedDoctorId: string | null;
    onSuccess: () => void;
}

interface Hospital {
    id: string,
    name: string
}

interface FormData {
    name: string;
    specialization: string;
    hospital: string;
    email: string;
    phone: string;
    availableDays: string[];
}

export const UpdateDoctorModal: React.FC<UpdateDoctorModalProps> = ({
    isModalOpen,
    onClose,
    selectedDoctorId,
    onSuccess
}) => {

    const [availableDays, setAvailableDays] = useState<string[]>([]);
    const [hospitals, setHospitals] = useState<Hospital[]>([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const specialtiesOptions = [
        "Cardiology",
        "Neurology",
        "Orthopedics",
        "Pediatrics",
        "Obstetrics and Gynecology",
        "Emergency Medicine",
        "Internal Medicine",
        "Surgery",
        "Anesthesiology",
        "Radiology",
        "Pathology",
        "Psychiatry",
        "Dermatology",
        "Ophthalmology",
        "ENT (Ear, Nose, Throat)",
        "Urology",
        "Oncology",
        "Gastroenterology",
        "Pulmonology",
        "Nephrology",
        "Endocrinology",
        "Rheumatology",
        "Infectious Diseases",
        "Critical Care",
        "Rehabilitation Medicine",
    ].map((specialty) => ({
        label: specialty,
        value: specialty
    }));
    
    const [formData, setFormData] = useState<FormData>({
        name: "",
        specialization: "",
        hospital: "",
        email: "",
        phone: "",
        availableDays: []
    });

    const selectDay = (day: string) => {
        setFormData(prev => {
            const updatedDays = prev.availableDays.includes(day)
                ? prev.availableDays.filter(d => d !== day)
                : [...prev.availableDays, day];

            return {
                ...prev,
                availableDays: updatedDays
            };
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            availableDays: availableDays,
            [name]: value
        }));
    };

    // Adding new doctor
    const handleSumit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(`http://localhost:5000/api/doctors/${selectedDoctorId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

             if (response.ok) {
                // Success
                toast.success("Doctor updated successfully!");
                onClose();
                onSuccess();
            } else {
                // Eroor handling
                const errorMsg = data.error || data.message || "Failed to submit";
                setError(errorMsg);
                toast.error(errorMsg)
            }
        } catch (error) {
            console.log("Error submitting form: ", error);
            setError("An error occured. Please try again");
            toast.error("An error occurred. Please try again");
        } finally {
            setIsLoading(false);
        }
    }

    // Fetching hospital data
    useEffect(() => {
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
    }, []);

    // Fetch doctor's information
    useEffect(() => {
        if (!selectedDoctorId) return;

        fetch(`http://localhost:5000/api/doctors/${selectedDoctorId}`)
        .then((res) => res.json())
        .then((data) => {
            if (data && data.doctor.hospital?.id) {
                setFormData(
                    {
                        ...data.doctor || [],
                        hospital: data.doctor.hospital.id
                    }
                );
            } else {
                console.log("Unexpected API response");
            }
        })
        .catch(err => console.error("Failed to fetch doctor", err));
    }, [selectedDoctorId]);

    console.log(formData)
    console.log(hospitals);

    return (
        <div className='fixed inset-0 bg-gray-400/30 backdrop-blur-md w-full h-full flex items-center justify-center z-50 p-10'>
            <div className='relative bg-white p-14 rounded-md w-fit max-h-[90vh] overflow-y-auto shadow-2xl/2 shadow-blue-100/10 border border-blue-100'>
                <button 
                    className='absolute text-gray-400 cursor-pointer top-4 right-4'
                    onClick={onClose}
                >
                    <X />
                </button>

                <h1 className='text-3xl font-semibold text-black text-center'>Update Doctor's Information</h1>

                <form action="" onSubmit={handleSumit} className='text-gray-300 mt-5 max-w-[400px] w-full'>
                    <div className="flex flex-col gap-3">
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Name</label>
                            <input type="text" name="name" id="name" onChange={handleInputChange} value={formData.name ?? ""} placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' required />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Specialization</label>
                            {/* <input type="text" name="specialization" id="specialization" placeholder='Specialization' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' /> */}
                            <Dropdown 
                                options={specialtiesOptions}
                                selected={formData.specialization}
                                onSelect={(value) => setFormData(prev => ({...prev, specialization: value}))}
                            />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Email</label>
                            <input type="text" name="email" id="email" onChange={handleInputChange} value={formData.email ?? ""} placeholder='Email' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Phone</label>
                            <input type="text" name="phone" id="phone" onChange={handleInputChange} value={formData.phone ?? ""} placeholder='Phone' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Hospital</label>
                            {/* <input type="text" name="hospital" id="hospital" onChange={handleInputChange} placeholder='Hospital' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' /> */}
                            <Dropdown 
                                options={hospitals.map((hospital) => ({
                                    label: hospital.name,
                                    value: hospital.id
                                }))}
                                selected={formData.hospital}
                                onSelect={(value) => 
                                    setFormData((prev) => ({...prev, hospital: value }))
                                }
                            />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-black text-sm'>Available Days</label>
                            <div className="flex flex-wrap gap-2 mt-1 justify-start items-center">
                                {weekdays.map(day => (
                                    <button 
                                        key={day}
                                        type="button"
                                        onClick={() => selectDay(day)}
                                        className={`px-4 py-1 rounded-full w-30 border transition ${formData.availableDays.includes(day) ? "bg-blue-400 text-white border-blue-400" : "bg-blue-50 text-blue-400 border-blue-400"}`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button className="w-full rounded-md shadow-2xl p-3 bg-blue-600 mt-8 text-white">
                            {isLoading ? "Submitting" : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}