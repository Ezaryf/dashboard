import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import StatsCard from '../StatsCard';
import { Users } from 'lucide-react';

describe('StatsCard', () => {
    it('renders title and value', () => {
        render(
            <StatsCard
                title="Total Users"
                value="1,234"
                icon={Users}
                change={12}
                trend="up"
            />
        );

        expect(screen.getByText('Total Users')).toBeInTheDocument();
        expect(screen.getByText('1,234')).toBeInTheDocument();
    });

    it('renders positive trend correctly', () => {
        render(
            <StatsCard
                title="Total Users"
                value="1,234"
                icon={Users}
                change={12}
                trend="up"
            />
        );

        expect(screen.getByText('12%')).toBeInTheDocument();
        expect(screen.getByText('12%')).toHaveClass('text-green-600');
    });

    it('renders negative trend correctly', () => {
        render(
            <StatsCard
                title="Total Users"
                value="1,234"
                icon={Users}
                change={5}
                trend="down"
            />
        );

        expect(screen.getByText('5%')).toBeInTheDocument();
        expect(screen.getByText('5%')).toHaveClass('text-red-600');
    });
});
