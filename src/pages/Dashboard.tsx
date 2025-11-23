import React from 'react';
import { DollarSign, Users, ShoppingBag, Activity } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { SalesChart, UserActivityChart, DeviceStatsChart } from '../components/Charts';
import PageTransition from '../components/PageTransition';

const Dashboard: React.FC = () => {
    const stats = [
        {
            title: 'Total Revenue',
            value: '$54,230',
            change: 12.5,
            trend: 'up' as const,
            icon: DollarSign,
            description: 'Compared to last month',
        },
        {
            title: 'Active Users',
            value: '2,345',
            change: 5.2,
            trend: 'up' as const,
            icon: Users,
            description: 'Compared to last month',
        },
        {
            title: 'Total Sales',
            value: '1,450',
            change: -2.4,
            trend: 'down' as const,
            icon: ShoppingBag,
            description: 'Compared to last month',
        },
        {
            title: 'Bounce Rate',
            value: '42.3%',
            change: 0.8,
            trend: 'neutral' as const,
            icon: Activity,
            description: 'Compared to last month',
        },
    ];

    return (
        <PageTransition>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Here's what's happening with your projects today.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <StatsCard key={stat.title} {...stat} />
                    ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-900 dark:ring-gray-800">
                        <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">Revenue Overview</h3>
                        <SalesChart />
                    </div>
                    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-900 dark:ring-gray-800">
                        <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">User Activity</h3>
                        <UserActivityChart />
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-900 dark:ring-gray-800">
                        <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">Device Distribution</h3>
                        <div className="h-64 flex items-center justify-center">
                            <DeviceStatsChart />
                        </div>
                    </div>
                    <div className="col-span-2 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-900 dark:ring-gray-800">
                        <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">Recent Transactions</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                                <thead>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Customer</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-800">
                                    {[
                                        { id: 1, customer: 'Customer 1', date: '2023-10-11', amount: '$120.50', status: 'Completed' },
                                        { id: 2, customer: 'Customer 2', date: '2023-10-12', amount: '$75.20', status: 'Completed' },
                                        { id: 3, customer: 'Customer 3', date: '2023-10-13', amount: '$350.00', status: 'Completed' },
                                        { id: 4, customer: 'Customer 4', date: '2023-10-14', amount: '$95.00', status: 'Pending' },
                                        { id: 5, customer: 'Customer 5', date: '2023-10-15', amount: '$210.75', status: 'Completed' },
                                    ].map((transaction) => (
                                        <tr key={transaction.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{transaction.customer}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{transaction.date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{transaction.amount}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${transaction.status === 'Completed'
                                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                                    }`}>
                                                    {transaction.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Dashboard;
