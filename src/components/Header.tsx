import React from 'react';
import { Menu, Moon, Sun, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    const { theme, setTheme } = useTheme();
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-10 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-700 dark:bg-gray-800 sm:px-6 lg:px-8">
            <div className="flex items-center">
                <button
                    onClick={onMenuClick}
                    className="mr-4 text-gray-500 hover:text-gray-700 focus:outline-none lg:hidden dark:text-gray-400 dark:hover:text-gray-200"
                >
                    <Menu size={24} />
                </button>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white lg:hidden">
                    AdminDash
                </h1>
            </div>

            <div className="flex items-center space-x-4">
                {/* Theme Toggle */}
                <button
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {/* Notifications */}
                <button className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-800" />
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3 border-l border-gray-200 pl-4 dark:border-gray-700">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role}</p>
                    </div>
                    <img
                        className="h-8 w-8 rounded-full object-cover ring-2 ring-white dark:ring-gray-800"
                        src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`}
                        alt={user?.name}
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
