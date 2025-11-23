import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
    id: string;
    type: NotificationType;
    message: string;
    duration?: number;
}

interface NotificationContextType {
    addNotification: (type: NotificationType, message: string, duration?: number) => void;
    removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const removeNotification = useCallback((id: string) => {
        setNotifications((prev) => prev.filter((notification) => notification.id !== id));
    }, []);

    const addNotification = useCallback(
        (type: NotificationType, message: string, duration = 5000) => {
            const id = crypto.randomUUID();
            setNotifications((prev) => [...prev, { id, type, message, duration }]);

            if (duration > 0) {
                setTimeout(() => {
                    removeNotification(id);
                }, duration);
            }
        },
        [removeNotification]
    );

    return (
        <NotificationContext.Provider value={{ addNotification, removeNotification }}>
            {children}
            <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
                <AnimatePresence>
                    {notifications.map((notification) => (
                        <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.9 }}
                            className={`flex w-full max-w-sm items-center gap-3 rounded-lg p-4 shadow-lg ring-1 ring-black/5 backdrop-blur-sm ${notification.type === 'success' ? 'bg-green-50 text-green-800 dark:bg-green-900/90 dark:text-green-100' :
                                    notification.type === 'error' ? 'bg-red-50 text-red-800 dark:bg-red-900/90 dark:text-red-100' :
                                        notification.type === 'warning' ? 'bg-yellow-50 text-yellow-800 dark:bg-yellow-900/90 dark:text-yellow-100' :
                                            'bg-blue-50 text-blue-800 dark:bg-blue-900/90 dark:text-blue-100'
                                }`}
                        >
                            {notification.type === 'success' && <CheckCircle className="h-5 w-5 flex-shrink-0" />}
                            {notification.type === 'error' && <AlertCircle className="h-5 w-5 flex-shrink-0" />}
                            {notification.type === 'warning' && <AlertCircle className="h-5 w-5 flex-shrink-0" />}
                            {notification.type === 'info' && <Info className="h-5 w-5 flex-shrink-0" />}

                            <p className="text-sm font-medium">{notification.message}</p>

                            <button
                                onClick={() => removeNotification(notification.id)}
                                className="ml-auto flex-shrink-0 rounded-full p-1 opacity-70 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </NotificationContext.Provider>
    );
};
