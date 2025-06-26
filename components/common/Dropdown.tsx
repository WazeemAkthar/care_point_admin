// components/common/Dropdown.tsx
"use client"
import { ChevronDown } from "lucide-react";
import React, { useEffect, useState } from "react";

export interface DropdownOption {
    label: string;
    value: string;
}

interface DropdownProps {
    options: DropdownOption[];
    selected: string;
    onSelect: (value: string) => void;
}

export const Dropdown: React.FC<DropdownProps> = ({
    options,
    selected,
    onSelect
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string>(() => {
        const matched = options.find(opt => opt.value === selected);
        return matched ?matched.label : 'Select';
    });

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleSelect = (option: DropdownOption) => {
        onSelect(option.value)
        setSelectedOption(option.label);
        setIsOpen(false);
    };

    useEffect(() => {
        const matched = options.find(opt => opt.value === selected);
        if (matched) {
            setSelectedOption(matched.label);
        }
    }, [selected, options]);

    return (
        <div className="flex w-full">
            <div className="relative inline-block text-left w-full">
                {/* Dropdown button */}
                <button
                    type="button"
                    className={`inline-flex justify-between w-full
                               rounded-md border border-gray-300 px-4 py-2 bg-white
                              hover:bg-gray-50 ${selectedOption !== "Select" ? 'text-gray-600' : 'text-gray-400/80'}`}
                    onClick={toggleDropdown}
                >
                    {selectedOption}
                    <ChevronDown className="ml-2 text-gray-400/80" />
                </button>

                {/* Dropdown menu */}
                {isOpen && (
                    <div className="origin-top-right absolute
                                    right-0 mt-2 w-full rounded-md
                                    shadow-lg bg-white ring-1 ring-gray-300
                                    ring-opacity-5 focus:outline-none">
                        <div className="py-1 max-h-48 overflow-auto">
                            {options.map((option, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="block px-4 py-2
                                               text-sm text-black
                                               hover:bg-gray-100"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleSelect(option);
                                    }}
                                >
                                    {option.label}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}