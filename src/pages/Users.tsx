import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import UserTable from '../components/UserTable';
import UserModal from '../components/UserModal';
import type { User } from '../types';
import PageTransition from '../components/PageTransition';
import { useNotification } from '../context/NotificationContext';

const initialUsers: User[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'editor', status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'viewer', status: 'inactive', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
];

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | undefined>(undefined);
    const { addNotification } = useNotification();

    const handleAddUser = (data: Omit<User, 'id' | 'avatar'>) => {
        const newUser: User = {
            id: crypto.randomUUID(),
            ...data,
            avatar: `https://ui-avatars.com/api/?name=${data.name}`,
        };
        setUsers([...users, newUser]);
        setIsModalOpen(false);
        addNotification('success', 'User created successfully');
    };

    const handleEditUser = (data: Partial<User>) => {
        if (!editingUser) return;
        const updatedUsers = users.map((user) =>
            user.id === editingUser.id ? { ...user, ...data } : user
        );
        setUsers(updatedUsers);
        setIsModalOpen(false);
        setEditingUser(undefined);
        addNotification('success', 'User updated successfully');
    };

    const handleDeleteUser = (userId: string) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter((user) => user.id !== userId));
            addNotification('success', 'User deleted successfully');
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

                <UserTable users={users} onEdit={openEditModal} onDelete={handleDeleteUser} />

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
