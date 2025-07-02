import { X } from "lucide-react";

interface ViewAppointmentProps {
    isModalOpen: boolean,
    onClose: () => void;
}


export const ViewAppointment: React.FC<ViewAppointmentProps> = ({
    isModalOpen,
    onClose,
}) => {
    return (
        <div className='fixed inset-0 bg-gray-400/30 backdrop-blur-md w-full h-full flex items-center justify-center z-50 p-10'>
            <div className='relative bg-white p-10 rounded-md w-fit max-h-[90vh] overflow-y-auto shadow-2xl/2 shadow-blue-100/10 border border-blue-100'>
                <button 
                    onClick={onClose}
                    className='absolute text-gray-400 cursor-pointer top-4 right-4'
                >
                    <X />
                </button>

                <h1 className='text-3xl font-semibold text-black text-center'>Appointment Details</h1>

                <div className="mt-5">
                    <div>
                        <span className="text-black">Patient</span>
                    </div>
                </div>
            </div>
        </div>
    )
}