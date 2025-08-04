// components/AddDoctorModal.tsx
"use client"
import { X } from "lucide-react";
import React, { useEffect, useState } from "react"
import { Dropdown } from "./common/Dropdown";
import toast from "react-hot-toast";
import { API_BASE_URL } from "@/utils/config";

interface UpdateDoctorModalProps {
    isModalOpen: boolean;
    onClose: () => void;
    selectedDoctorId: string | null;
    onSuccess: () => void;
}

interface Hospital {
    isActive: boolean;
    id: string,
    name: string
}

interface FormData {
    name: string;
    specialization: string;
    hospital: string;
    email: string;
    phone: string;
    consultationFee: string;
    availableSlots: {
        [day: string]: { from: string; to: string}[];
    };
}

const convertTo24HourFormat = (time12h: string): string => {
    const [time, modifier] = time12h.split(" ");
    let [hours] = time.split(":").map(Number);
    const minutes = Number(time.split(":")[1]);

    if (modifier === "PM" && hours < 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

export const UpdateDoctorModal: React.FC<UpdateDoctorModalProps> = ({
    onClose,
    selectedDoctorId,
    onSuccess
}) => {

    const [hospitals, setHospitals] = useState<Hospital[]>([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const weekdaysMap: {[key: string]: string} = {
        Mon: "Monday",
        Tue: "Tuesday",
        Wed: "Wednesday",
        Thu: "Thursday",
        Fri: "Friday",
        Sat: "Saturday",
        Sun: "Sunday",
    };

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
        consultationFee: "",
        availableSlots: {},
    });

    const selectDay = (day: string) => {
        setFormData(prev => {
            const timeSlots = { ...prev.availableSlots };

            if (day in timeSlots) {
                delete timeSlots[day];
            } else {
                timeSlots[day] = [{ from: "", to: "" }];
            }

            return { ...prev, availableSlots: timeSlots };
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleTimeSlotChange = (day: string, index: number, field: "from" | "to", value: string) => {
        setFormData(prev => {
            const updatedDaySlots = [...(prev.availableSlots[day] || [])];
            updatedDaySlots[index] = { ...updatedDaySlots[index], [field]: value };

            return {
                ...prev,
                availableSlots: {
                    ...prev.availableSlots,
                    [day]: updatedDaySlots,
                },
            };
        });
    };

    const addTimeSlot = (day: string) => {
        setFormData(prev => ({
            ...prev,
            availableSlots: {
                ...prev.availableSlots,
                [day]: [...(prev.availableSlots[day] || []), { from: "", to: "" }],
            },
        }));
    };

    const removeTimeSlot = (day: string, index: number) => {
        setFormData(prev => {
            const updated = [...(prev.availableSlots[day] || [])];
            updated.splice(index, 1);
            return {
                ...prev,
                availableSlots: {
                    ...prev.availableSlots,
                    [day]: updated,
                },
            };
        });
    };

    // Update doctor
    const handleSumit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Convert 24-hour time to 12-hour format with AM/PM
        const convertTo12HourFormat = (time24: string): string => {
            const [hour, minute] = time24.split(":").map(Number);
            const suffix = hour >= 12 ? "PM" : "AM";
            const hour12 = hour % 12 === 0 ? 12 : hour % 12;
            return `${String(hour12).padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${suffix}`;
        };

        // Format slots before sending
        const formattedAvailableSlots: Record<string, string[]> = {};
        for (const [day, slots] of Object.entries(formData.availableSlots)) {
            formattedAvailableSlots[day] = slots
                .filter((slot) => slot.from) // skip if `from` is empty
                .map((slot) => convertTo12HourFormat(slot.from));
        }

        const payload = {
            ...formData,
            availableSlots: formattedAvailableSlots,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/doctors/${selectedDoctorId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

             if (response.ok) {
                // Success
                toast.success("Doctor updated successfully!");
                onClose();
                onSuccess();
            } else {
                // Error handling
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
        fetch(`${API_BASE_URL}/hospitals`)
        .then((res) => res.json())
        .then((data) => {
            if (data.success && Array.isArray(data.hospitals)) {
                const activeHospitals = data.hospitals.filter(
                    (hospital: Hospital) => hospital.isActive === true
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

        fetch(`${API_BASE_URL}/doctors/${selectedDoctorId}`)
        .then((res) => res.json())
        .then((data) => {
            if (data && data.doctor.hospital?.id) {
                const formattedSlots: FormData["availableSlots"] = {};
                for (const day in data.doctor.availableSlots) {
                    const times = data.doctor.availableSlots[day];
                    formattedSlots[day] = times.map((time: string) => ({
                        from: convertTo24HourFormat(time),
                        to: "" // Optional: set empty or actual 'to' if available
                    }));
                }

                setFormData({
                    ...data.doctor,
                    hospital: data.doctor.hospital.id,
                    availableSlots: formattedSlots
                });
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

                <h1 className='text-3xl font-semibold text-black text-center'>Update Doctor&apos;s Information</h1>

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
                            <label htmlFor="hospital" className='text-black text-sm'>Hospital</label>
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
                            <label htmlFor="consultationFee" className='text-black text-sm'>Consultation Fee</label>
                            <input type="text" name="consultationFee" id="consultationFee" onChange={handleInputChange} value={formData.consultationFee ?? ""} placeholder='Consultation Fee' className='border px-4 py-2 rounded-md text-gray-600 border-gray-300 hover:border-blue-600 outline-none active:border-blue-600' />
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="name" className='text-black text-sm'>Available Days & Time Slots</label>
                            <div className="w-full flex flex-wrap gap-1 mt-1 p-1 justify-start items-center bg-gray-200 rounded-md">
                                {Object.entries(weekdaysMap).map(([short, full]) => (
                                    <button 
                                        key={short}
                                        type="button"
                                        onClick={() => selectDay(full)}
                                        className={`w-12 rounded-md text-sm transition cursor-pointer ${
                                            full in formData.availableSlots ? "bg-blue-400 text-white border-blue-400" : "text-gray-500"
                                        }`}
                                    >
                                        {short}
                                    </button>
                                ))}
                            </div>

                            {Object.entries(formData.availableSlots).map(([day, slots]) => (
                                <div key={day} className="mt-4 border border-blue-300 rounded-md p-3 bg-white">
                                    <h4 className="text-sm text-black font-medium mb-2">{day}</h4>
                                    {slots.map((slot, index) => (
                                        <div key={index} className="flex items-center gap-2 mb-2">
                                            <span className="text-black">From</span>
                                            <input
                                                type="time"
                                                value={slot.from}
                                                onChange={(e) => handleTimeSlotChange(day, index, "from", e.target.value)}
                                                className="border px-2 py-1 rounded text-gray-600"
                                                required
                                            />
                                            {/* <span className="text-black">to</span>
                                            <input
                                                type="time"
                                                value={slot.to}
                                                onChange={(e) => handleTimeSlotChange(day, index, "to", e.target.value)}
                                                className="border px-2 py-1 rounded text-gray-600"
                                                required
                                            /> */}
                                            {slots.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeTimeSlot(day, index)}
                                                    className="text-red-500 text-xs"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => addTimeSlot(day)}
                                        className="text-blue-500 text-sm mt-1"
                                    >
                                        + Add Another Slot
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button className="w-full rounded-md shadow-2xl p-3 bg-blue-600 mt-8 text-white">
                            {isLoading ? "Submitting" : "Submit"}
                        </button>
                        {error && (
                            <div className="text-red-500 text-sm mt-2">
                                {error}
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    )
}