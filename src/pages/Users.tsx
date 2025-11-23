import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import UserTable from '../components/UserTable';
import UserModal from '../components/UserModal';
import type { User } from '../types';
import PageTransition from '../components/PageTransition';
import { useNotification } from '../context/NotificationContext';

import { getUsers, createUser, updateUser, deleteUser } from '../api/users';

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | undefined>(undefined);
    const { addNotification } = useNotification();

    const fetchUsers = async () => {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (error) {
            addNotification('error', 'Failed to fetch users');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    React.useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = async (data: Omit<User, 'id' | 'avatar'>) => {
        const newUser: User = {
            id: crypto.randomUUID(),
            ...data,
            avatar: `https://ui-avatars.com/api/?name=${data.name}`,
        };
        try {
            await createUser(newUser);
            setUsers([...users, newUser]);
            setIsModalOpen(false);
            addNotification('success', 'User created successfully');
        } catch (error) {
            addNotification('error', 'Failed to create user');
            console.error(error);
        }
    };

    const handleEditUser = async (data: Partial<User>) => {
        if (!editingUser) return;
        const updatedUser = { ...editingUser, ...data } as User;

        try {
            await updateUser(updatedUser);
            const updatedUsers = users.map((user) =>
                user.id === editingUser.id ? updatedUser : user
            );
            setUsers(updatedUsers);
            setIsModalOpen(false);
            setEditingUser(undefined);
            addNotification('success', 'User updated successfully');
        } catch (error) {
            addNotification('error', 'Failed to update user');
            console.error(error);
        }
    };

    const handleDeleteUser = async (userId: string) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(userId);
                setUsers(users.filter((user) => user.id !== userId));
                addNotification('success', 'User deleted successfully');
            } catch (error) {
                addNotification('error', 'Failed to delete user');
                console.error(error);
            }
        }
    };

    const openEditModal = (user: User) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const openCreateModal = () => {
        setEditingUser(undefined);
        setIsModalOpen(true);
    };

    return (
        <PageTransition>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage user access and roles.
                        </p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="flex items-center rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Add User
                    </button>
                </div>

                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    </div>
                ) : (
                    <UserTable users={users} onEdit={openEditModal} onDelete={handleDeleteUser} />
                )}

                {isModalOpen && (
                    <UserModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={editingUser ? handleEditUser : handleAddUser}
                        user={editingUser}
                    />
                )}
            </div>
        </PageTransition>
    );
};

export default Users;
