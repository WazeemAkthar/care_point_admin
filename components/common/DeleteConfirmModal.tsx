import React from "react";


interface ConfirmModalProps {
    isOpen: boolean;
    title?: string,
    message: string,
    onConfirm: () => void;
    onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
    isOpen,
    title = "Confirm",
    message,
    onConfirm,
    onCancel,
}) => {
    if (!isOpen) {
        return null;
    }

    return (
        <div className='fixed inset-0 bg-gray-400/30 backdrop-blur-md w-full h-full flex items-center justify-center z-50 p-10'>
            <div className="bg-white p-10 rounded-md border border-blue-100 shadow-2xl shadow-blue-100 max-w-sm w-full">
                <h2 className="text-xl font-semibold text-black mb-4">{title}</h2>
                <p className="text-black">{message}</p>
                <div className="flex gap-10 justify-around mt-10">
                    <button onClick={onConfirm} className="bg-red-600 px-10 py-2 rounded-md hover:bg-red-700 cursor-pointer">Delete</button>
                    <button onClick={onCancel} className="bg-gray-300 text-white px-10 py-2 rounded-md cursor-pointer hover:bg-gray-400">Cancel</button>
                </div>
            </div>
            
        </div>
    )
}