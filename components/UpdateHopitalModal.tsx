import { X } from "lucide-react";
import React, { useEffect, useState } from "react"
import toast from "react-hot-toast";
import { MultiselectDropdown } from "./common/MultiselectDropdown";
import { API_BASE_URL } from "@/utils/config";

interface UpdateHospitalModalProps {
    isModalOpen: boolean;
    onClose: () => void;
    selectedHospitalId: string | null;
    onSuccess: () => void;
}

interface FormData {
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
    specialties: string[];
    capacity: {
        totalBeds: number;
        availableBeds: number;
        emergencyBeds: number;
        icuBeds: number;
    };
    isActive: boolean;
}

export const UpdateHopitalModal: React.FC<UpdateHospitalModalProps> = ({
    isModalOpen,
    onClose,
    selectedHospitalId,
    onSuccess
}) => {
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
    ];

    const [formData, setFormData] = useState<FormData>({
        name: "",
        address: {
            street: "",
            city: "",
            state: "",
            zipCode: "",
            country: "",
        },
        phoneNumber: "",
        email: "",
        specialties: [],
        capacity: {
            totalBeds: 0,
            availableBeds: 0,
            emergencyBeds: 0,
            icuBeds: 0,
        },
        isActive: true,
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { name, value, type } = e.target;

        if (type === "checkbox") {
            const checked = (e.target as HTMLInputElement).checked;

            if (name === "specialties") {
                setFormData(prev => ({
                    ...prev,
                    specialties: checked 
                    ? [...prev.specialties, value] 
                    : prev.specialties.filter(item => item !== value)
                }));
            } 
        } else if (name.includes(".")) {
            const [parent, child] = name.split(".");

            if (parent === "address") {
                setFormData(prev => ({
                    ...prev,
                    address: {
                    ...prev.address,
                    [child]: value
                    }
                }));
                } else if (parent === "capacity") {
                setFormData(prev => ({
                    ...prev,
                    capacity: {
                    ...prev.capacity,
                    [child]: value === "" ? 0 : Number(value)
                    }
                }));
            }             
        } 
        else if (name === "emergencyServices") {
            setFormData(prev => ({
                ...prev,
                emergencyServices: value === "true"
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === "number" ? (value === "" ? 0 : Number(value)) : value
            }));
        }

        if (error) setError('');
    };


    // Update the hospital information
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_BASE_URL}/hospitals/${selectedHospitalId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                toast.success("Hospital updated successfully!");
                onClose();
                onSuccess();
            } else {
                setError(result.message || "Update failed");
                toast.error(result.message || "Update failed");
            }
        } catch (error) {
            console.error("Error updating data: ", error);
            toast.error("An error occurred");
        } finally {
            setIsLoading(false);
        }
    }

    // Get hospital details by ID
    useEffect(() => {
        if (!selectedHospitalId) return;

        fetch(`${API_BASE_URL}/hospitals/${selectedHospitalId}`)
        .then((res) => res.json())
        .then((data) => {
            if (data.success) {
                // console.log(data.hospitals)
                setFormData(data.hospital || []);
            } else {
                console.log("Unexpected API response");
            }
        })
        .catch(err => console.error("Failed to fetch hospitals", err));
    }, [selectedHospitalId]);

    return (
        <div className='fixed inset-0 bg-gray-400/30 backdrop-blur-md w-full h-full flex items-center justify-center z-50 p-10'>
            <div className='relative bg-white p-10 rounded-md w-fit max-h-[90vh] overflow-y-auto shadow-2xl/2 shadow-blue-100/10 border border-blue-100'>
                <button 
                    className='absolute text-gray-400 cursor-pointer top-4 right-4'
                    onClick={onClose}
                >
                    <X />
                </button>
                <h1 className='text-3xl font-semibold text-black'>Update Hospital Information</h1>
            
                <form action="" className='text-gray-300'>
                    <div className='mt-8'>
                        <div className='flex-1 flex flex-col max-w-[550px]'>
                            <div className='flex flex-col'>
                                <label htmlFor="name" className='text-black font-semibold'>Hospital Name</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} placeholder='Name' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                            </div>
                            <div className='flex flex-col gap-2 mt-4'>
                                <label htmlFor="address" className='text-black font-semibold -mb-2'>Address</label>
                                <input type="text" name="address.street" id="" value={formData.address.street} onChange={handleInputChange} placeholder='Street' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                <div className='flex flex-wrap gap-2 w-full justify-between'>
                                    <input type="text" name="address.city" id="" value={formData.address.city} onChange={handleInputChange} placeholder='City' className='relative border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                    <input type="text" name="address.state" id="" value={formData.address.state} onChange={handleInputChange} placeholder='State' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                </div>    
                                    <div className='flex flex-wrap gap-2 w-full justify-between'>
                                    <input type="text" name="address.zipCode" id="" value={formData.address.zipCode} onChange={handleInputChange} placeholder='Zip Code' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                    <input type="text" name="address.country" id="" value={formData.address.country} onChange={handleInputChange} placeholder='Country' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                </div>                            
                            </div>
                            <div className='flex flex-wrap gap-3 mt-4 justify-between'>
                                <div className='flex flex-col gap-2 w-full justify-between'>
                                    <label htmlFor="phoneNumber" className='text-black font-semibold -mb-2'>Phone Number</label>
                                    <input type="text" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} placeholder='Phone Number' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                </div>    
                                    <div className='flex flex-col gap-2 w-full justify-between'>
                                    <label htmlFor="email" className='text-black font-semibold -mb-2'>Email</label>
                                    <input type="text" name="email" id="email" value={formData.email} onChange={handleInputChange} placeholder='Email' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                </div>                            
                            </div>
                        </div>

                        <div className='flex-1 flex flex-col max-w-[550px] mt-4'>
                            <div className='flex flex-col'>
                                <label htmlFor="specialties" className='text-black font-semibold'>Specialties</label>
                                {/* <div className='flex flex-wrap gap-4 justify-between py-1 px-3'>
                                    {specialtiesOptions.map((option, index) => (
                                        <span key={index} className='flex items-center gap-1'>
                                            <input type="checkbox" name="specialties" id="" value={option} checked={formData.specialties.includes(option)} onChange={handleInputChange} />
                                            <label htmlFor={option} className='text-black text-sm'>{option}</label>
                                        </span>
                                    ))};
                                </div>                             */}
                                <MultiselectDropdown
                                    options={specialtiesOptions}
                                    selected={formData.specialties}
                                    onChange={(selectedSpecialties) => 
                                        setFormData(prev => ({ ...prev, specialties: selectedSpecialties }))
                                    }
                                />
                            </div>
                            
                            <div className='flex flex-col gap-2 mt-4'>
                                <label htmlFor="" className='text-black font-semibold -mb-2'>Capacity</label>
                                <div className='flex flex-wrap gap-2 w-full justify-between'>
                                    <input type="number" name="capacity.totalBeds" id="" value={formData.capacity.totalBeds === 0 ? "" : formData.capacity.totalBeds} onChange={handleInputChange} placeholder='Total Beds' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                    <input type="number" name="capacity.availableBeds" id="" value={formData.capacity.availableBeds === 0 ? "" : formData.capacity.availableBeds} onChange={handleInputChange}  placeholder='Available Beds' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                </div>    
                                <div className='flex flex-wrap gap-2 w-full justify-between'>
                                    <input type="number" name="capacity.emergencyBeds" id="" value={formData.capacity.emergencyBeds === 0 ? "" : formData.capacity.emergencyBeds} onChange={handleInputChange}  placeholder='Emergency Beds' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                    <input type="number" name="capacity.icuBeds" id="" value={formData.capacity.icuBeds === 0 ? "" : formData.capacity.icuBeds} onChange={handleInputChange}  placeholder='ICU Beds' className='border px-4 py-2 rounded-md text-gray-600 border-gray-400 hover:border-blue-600 outline-none active:border-blue-600' />
                                </div>                            
                            </div>

                            {/* Update button */}
                            <button type='submit' onClick={handleUpdate} disabled={isLoading} className='bg-blue-600 mt-10 w-full h-12 text-lg rounded-md shadow-2xl cursor-pointer'>
                                {isLoading ? "Updating..." : "Update"}
                            </button>
                        </div>
                    </div>                    
                </form>
            </div>
        </div>
    );
}