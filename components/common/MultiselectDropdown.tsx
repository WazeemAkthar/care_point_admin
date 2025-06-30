// components/common/MultiselectDropdown.tsx
"use client"

import { Search, SearchIcon, Tag, X } from "lucide-react"
import React, { useRef, useState } from "react"

interface MultiselectDropdownProps {
    options: string[];
    selected: string[];
    onChange: (selected: string[]) => void;
}

export const MultiselectDropdown: React.FC<MultiselectDropdownProps> = ({
    options,
    selected,
    onChange
}) => {
    const [query, setQuery] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const selectedOptions = selected;

    const inputRef = useRef<HTMLInputElement>(null);

    const filteredOptions = options.filter((item) => 
        item?.toLocaleLowerCase()?.includes(query.toLocaleLowerCase()?.trim()) && !selectedOptions.includes(item)
    );

    const isDisable = 
        !query?.trim() || 
        selectedOptions.some(
            (item) => 
            item?.toLocaleLowerCase()?.trim() === query?.toLocaleLowerCase()?.trim()
        );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.trimStart();
        setQuery(value);
    }

    return (
        <div className="w-full relative">
            <div className="relative w-full text-sm">
                {selectedOptions?.length ? 
                    <div className="flex flex-wrap gap-2 bg-white w-full relative text-xs p-1 mb-2">
                        {selectedOptions.map((option) => {
                            return (
                                <div 
                                    key={option} 
                                    className="rounded-md flex items-center gap-2 w-fit py-1.5 px-3 border border-blue-400 bg-blue-50 text-blue-400"
                                >
                                    {option}
                                    <div
                                        onClick={() => 
                                            onChange(selected.filter((i) => i !== option))
                                        }
                                        onMouseDown={(e) => e.preventDefault()} 
                                        className="hover:text-blue-600 cursor-pointer"
                                    >
                                        <X size={16} />
                                    </div>
                                </div>
                            )
                        })}
                        <div className="w-full text-right">
                            <span 
                                onClick={() => {
                                    onChange([]);
                                    inputRef.current?.focus();
                                }}
                                className="text-gray-400 cursor-pointer"
                            >
                                Clear all
                            </span>
                        </div>
                    </div>
                    :
                    null
                }
                <div className="bg-white rounded-md flex items-center justify-between px-4 py-2 w-full gap-2.5 border border-gray-400">
                    <SearchIcon className="text-gray-400" size={20} />
                    <input 
                        ref={inputRef}
                        type="text" 
                        value={query} 
                        onChange={handleChange} 
                        onFocus={() => setMenuOpen(true)} 
                        onBlur={() => setMenuOpen(false)} 
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !isDisable) {
                                onChange([...selected, query]);
                                setQuery("");
                                setMenuOpen(true);
                            }
                        }}
                        placeholder="Search" 
                        className="bg-transparent flex-1 outline-none text-gray-600" 
                    />
                    {/* <button 
                        onClick={() => {
                            if (isDisable) {
                                return;
                            }
                            setSelectedOptions((prev) => [ ...prev, query]);
                            setQuery("");
                            inputRef.current?.focus();
                        }}
                        className="text-sm disabled:text-gray-300 text-blue-400 disabled:cursor-not-allowed"
                        disabled={isDisable}
                    >
                        + Add
                    </button>  */}
                </div>

                {/* Options */}
                {menuOpen &&
                    <div className="bg-white absolute shadow-md rounded-md w-full max-h-52 mt-2 p-1 flex border overflow-y-auto text-gray-400">
                        <ul className="w-full">
                            {filteredOptions?.length ? filteredOptions.map((option, index) => (
                                <li 
                                    key={option} 
                                    className="px-2 py-1.5 cursor-pointer hover:bg-blue-50 hover:text-blue-500 rounded-md w-full"
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => {
                                        if (!selected.includes(option)) {
                                            onChange([...selected, option]);
                                        }
                                        setQuery("");
                                        setMenuOpen(true);
                                    }}
                                >
                                    {option}
                                </li>
                            )) : (
                                <li className="p-2 text-gray-300">No options available</li>
                            )}
                        </ul>
                    </div>
                }
            </div>            
        </div>
    )
}