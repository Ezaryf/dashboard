import React from 'react';
import { useForm } from 'react-hook-form';
import { User, Bell, Lock, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import PageTransition from '../components/PageTransition';

const Settings: React.FC = () => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();
    const { register, handleSubmit } = useForm({
        defaultValues: {
            name: user?.name || '',
            email: user?.email || '',
            notifications: true,
            marketing: false,
        },
    });

    interface SettingsFormData {
        name: string;
        email: string;
        notifications: boolean;
        marketing: boolean;
    }

    const onSubmit = (data: SettingsFormData) => {
        console.log(data);
        alert('Settings saved!');
    };

    return (
        <PageTransition>
            <div className="max-w-4xl space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Manage your account settings and preferences.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-12">
                    <div className="md:col-span-4 lg:col-span-3">
                        <nav className="space-y-1">
                            <a href="#profile" className="flex items-center rounded-md bg-primary-50 px-3 py-2 text-sm font-medium text-primary-700 dark:bg-primary-900/20 dark:text-primary-400">
                                <User className="mr-3 h-5 w-5 flex-shrink-0" />
                                Profile
                            </a>
                            <a href="#notifications" className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800">
                                <Bell className="mr-3 h-5 w-5 flex-shrink-0" />
                                Notifications
                            </a>
                            <a href="#security" className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800">
                                <Lock className="mr-3 h-5 w-5 flex-shrink-0" />
                                Security
                            </a>
                            <a href="#appearance" className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800">
                                <Moon className="mr-3 h-5 w-5 flex-shrink-0" />
                                Appearance
                            </a>
                        </nav>
                    </div>

                    <div className="md:col-span-8 lg:col-span-9 space-y-6">
                        {/* Profile Section */}
                        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-800 dark:ring-gray-700">
                            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Profile Information</h2>
                            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                                        <input
                                            {...register('name')}
                                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                                        <input
                                            {...register('email')}
                                            type="email"
                                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bio</label>
                                    <textarea
                                        rows={4}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        placeholder="Tell us a little about yourself..."
                                    />
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Appearance Section */}
                        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-800 dark:ring-gray-700">
                            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Appearance</h2>
                            <div className="mt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">Theme Preference</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Choose between light and dark mode.</p>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
                                        <button
                                            onClick={() => setTheme('light')}
                                            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${theme === 'light'
                                                ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-600 dark:text-white'
                                                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                                                }`}
                                        >
                                            Light
                                        </button>
                                        <button
                                            onClick={() => setTheme('dark')}
                                            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${theme === 'dark'
                                                ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-600 dark:text-white'
                                                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                                                }`}
                                        >
                                            Dark
                                        </button>
                                        <button
                                            onClick={() => setTheme('system')}
                                            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${theme === 'system'
                                                ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-600 dark:text-white'
                                                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                                                }`}
                                        >
                                            System
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Settings;
