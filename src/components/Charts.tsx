import { useState, useEffect } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { useTheme } from '../context/ThemeContext';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
);

export const SalesChart = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [salesData, setSalesData] = useState([12000, 19000, 15000, 25000, 22000, 30000, 35000]);
    const [expensesData, setExpensesData] = useState([8000, 12000, 10000, 15000, 14000, 18000, 20000]);

    useEffect(() => {
        const interval = setInterval(() => {
            setSalesData(prev => prev.map(val => val + Math.floor(Math.random() * 2000 - 1000)));
            setExpensesData(prev => prev.map(val => val + Math.floor(Math.random() * 1000 - 500)));
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const options = {
        responsive: true,
        animation: {
            duration: 1000,
        },
        plugins: {
            legend: {
                position: 'top' as const,
                labels: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                grid: {
                    color: isDark ? '#374151' : '#e5e7eb',
                },
                ticks: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
        },
    };

    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'Revenue',
                data: salesData,
                borderColor: '#0ea5e9',
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                fill: true,
                tension: 0.4,
            },
            {
                label: 'Expenses',
                data: expensesData,
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    return <Line options={options} data={data} />;
};

export const UserActivityChart = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [activeUsers, setActiveUsers] = useState([500, 600, 750, 800, 900, 1200, 1000]);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveUsers(prev => prev.map(val => Math.max(0, val + Math.floor(Math.random() * 100 - 50))));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const options = {
        responsive: true,
        animation: {
            duration: 1000,
        },
        plugins: {
            legend: {
                position: 'top' as const,
                labels: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
        },
        scales: {
            y: {
                grid: {
                    color: isDark ? '#374151' : '#e5e7eb',
                },
                ticks: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
        },
    };

    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Active Users',
                data: activeUsers,
                backgroundColor: '#0ea5e9',
            },
        ],
    };

    return <Bar options={options} data={data} />;
};

export const DeviceStatsChart = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [deviceData, setDeviceData] = useState([65, 25, 10]);

    useEffect(() => {
        const interval = setInterval(() => {
            setDeviceData(prev => {
                const change = Math.floor(Math.random() * 5);
                const idx = Math.floor(Math.random() * 3);
                const newData = [...prev];
                newData[idx] = Math.max(0, newData[idx] + (Math.random() > 0.5 ? change : -change));
                return newData;
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const data = {
        labels: ['Desktop', 'Mobile', 'Tablet'],
        datasets: [
            {
                data: deviceData,
                backgroundColor: [
                    '#0ea5e9',
                    '#38bdf8',
                    '#7dd3fc',
                ],
                borderColor: isDark ? '#111827' : '#ffffff',
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        animation: {
            duration: 1000,
        },
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    color: isDark ? '#9ca3af' : '#374151',
                },
            },
        },
    };

    return <Doughnut data={data} options={options} />;
};
