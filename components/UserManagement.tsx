"use client"

import { Search, Users } from "lucide-react"
import React, { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { ConfirmModal } from "./common/DeleteConfirmModal"

interface User {
    _id: string,
    username: string,
    email: string,
    phone: string
}

export const UserManagement: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [users, setUsers] = useState<User[]>([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
    const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);

    // Filter data
    const filteredUsers = users.filter(user =>
        (user.username?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (user.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (user.phone || "").includes(searchTerm)
    );

    // Delete user
    const handleDelete = async () => {
    try {
        const response = await fetch(`http://localhost:5000/api/users/${selectedUserId}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (response.ok) {
            // Remove deleted user from the list
            setUsers(prev => prev.filter(h => h._id !== selectedUserId));
            setShowDeleteConfirmModal(false);
            setSelectedUserId(null);
            toast.success("User deleted successfully");
        } else {
            console.error(data.message || "Failed to delete the user");
        }
    } catch (error) {
        console.error("Error deleting user: ", error);
    }
  }

    // Fetching users data
    const fetchUsers = () => {
        const query = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            search: searchTerm
        });

        fetch(`http://localhost:5000/api/users?${query}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.success && Array.isArray(data.users)) {   
                    const activeUser = data.users.filter(
                        (user: any) => user.isActive
                    );             
                    // console.log(data.users)
                    setUsers(activeUser);
                    setTotalPages(data.pagination.pages);
                    setLimit(data.pagination.limit);
                } else {
                    console.log("Unexpected API response");
                }
            })
            .catch(err => console.error("Failed to fetch users", err));
    }

    useEffect(() => {
        fetchUsers();
    }, [page, searchTerm]);
    
    return (
        <div>
            {/* Modal to confirm deleting a user */}
            <ConfirmModal 
                isOpen={showDeleteConfirmModal} 
                message='Are you sure you want to delete this user?'
                onConfirm={handleDelete}
                onCancel={() => {
                    setShowDeleteConfirmModal(false)
                    setSelectedUserId(null)
                }}
            />
            <div className="space-y-4 sm:space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
                    <Users className="w-6 h-6 sm:w-7 sm:h-7 mr-2 text-blue-600" />
                    User Management
                </h2>

                {/* Search and Filters */}
                <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>                    
                    </div>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone Number</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredUsers.map((user) => (
                                    <tr key={user.email}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{user.username}</div>
                                            {/* <div className="text-sm text-gray-500">{user.email}</div> */}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500">{user.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {user.phone || "-"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button 
                                                onClick={() => {
                                                    setSelectedUserId(user._id);
                                                    setShowDeleteConfirmModal(true);
                                                }}
                                                className="text-red-600 hover:text-red-700 cursor-pointer"                                                
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination Control */}
                <div className="text-gray-600 flex justify-between items-center mt-4">
                    <button
                        className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
                        onClick={() => setPage(p => Math.max(p - 1, 1))}
                        disabled={page === 1}
                    >
                        Prevoius
                    </button>
                    <span className="text-sm">Page {page} of {totalPages}</span>
                    <button
                        className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
                        onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                        disabled={page === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}