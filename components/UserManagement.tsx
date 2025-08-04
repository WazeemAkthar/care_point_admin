"use client"

import { Search, Users } from "lucide-react"
import React, { useEffect, useState, useCallback } from "react"
import toast from "react-hot-toast"
import { ConfirmModal } from "./common/DeleteConfirmModal"
import { API_BASE_URL } from "@/utils/config"

interface UserManagementProps {
    user: User;
}

interface User {
    _id: string,
    id: string,
    username: string,
    email: string,
    phone: string,
    role: string,
    linkedEntityId?: string,
    linkedEntityType?: string,
    isActive?: boolean
}

export const UserManagement: React.FC<UserManagementProps> = ({ user }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [users, setUsers] = useState<User[]>([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
    const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Filter data
    const filteredUsers = users.filter(userItem =>
        (userItem.username?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (userItem.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (userItem.phone || "").includes(searchTerm)
    );

    // Delete user
    const handleDelete = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${selectedUserId}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (response.ok) {
            // Remove deleted user from the list
            setShowDeleteConfirmModal(false);
            setSelectedUserId(null);
            toast.success("User deleted successfully");

            fetchUsers();
        } else {
            console.error(data.message || "Failed to delete the user");
        }
    } catch (error) {
        console.error("Error deleting user: ", error);
    }
  }

    // Fetching users data
    const fetchUsers = useCallback(() => {
        setIsLoading(true);

        const query = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            search: searchTerm
        });

        // If the logged-in user is a hospital or doctor, add linkedEntityId and type
        if (user.role === "hospital" || user.role === "doctor") {
            query.append("type", user.role);
            query.append("linkedEntityId", user.linkedEntityId || "");
        }

        fetch(`${API_BASE_URL}/users?${query.toString()}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.success && Array.isArray(data.users)) {  
                    let activeUsers = data.users.filter(
                        (userItem: User) => userItem.isActive
                    ); 

                    if (user?.role === "doctor") {
                        activeUsers = activeUsers.filter(
                            (u: User) => u.role === "user"
                        );
                    } 
                    // else if (user?.role === "hospital") {
                    //     activeUsers = activeUsers.filter(
                    //         (u: User) => u.role === "doctor" || u.role === "user"
                    //     );
                    // }

                    setUsers(activeUsers);
                    setTotalPages(data.pagination.pages);
                    setLimit(data.pagination.limit);
                } else {
                    console.log("Unexpected API response");
                }
            })
            .catch(err => console.error("Failed to fetch users", err))
            .finally(() => setIsLoading(false));
    }, [page, searchTerm, user.role, user.linkedEntityId, limit]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);
    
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
                <div className="w-full bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="w-full flex flex-col sm:flex-row gap-4">
                        <div className="w-full flex-1 relative">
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

                <div className="w-full bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">  
                    {filteredUsers.length > 0 ? (               
                        <div className="w-full overflow-x-auto">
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
                                    {filteredUsers.map((userItem) => (
                                        <tr key={userItem.email}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">{userItem.username}</div>
                                                <div className="text-sm text-gray-500">{userItem.role}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-500">{userItem.email}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {userItem.phone || "-"}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button 
                                                    onClick={() => {
                                                        setSelectedUserId(userItem.id);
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
                    ) : !isLoading ? (
                        <div className="text-center py-12 bg-white">
                            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500">No users found</p>
                        </div>                        
                    ): (
                        <div className="text-center py-12">
                            <p className='text-gray-400 text-2xl'>Loading Users...</p>
                        </div>
                    )}
                </div>

                {/* Pagination Control */}
                {filteredUsers.length > 0 &&
                    <div className="text-gray-600 flex justify-center items-center gap-10 mt-4">
                        <button
                            className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
                            onClick={() => setPage(p => Math.max(p - 1, 1))}
                            disabled={page === 1}
                        >
                            Previous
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
                }
            </div>
        </div>
    )
}