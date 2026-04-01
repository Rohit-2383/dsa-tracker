import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Dashboard from '../components/dashboard/Dashboard';

// Mock the store
jest.mock('../../store/problemStore', () => ({
  useProblems: () => [
    {
      id: '1',
      title: 'Two Sum',
      difficulty: 'easy',
      topic: 'array',
      solved: true,
      attempts: 2,
    },
  ],
}));

describe('Dashboard', () => {
  it('renders dashboard with stats', () => {
    render(<Dashboard />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Total Problems')).toBeInTheDocument();
    expect(screen.getByText('Solved')).toBeInTheDocument();
  });

  it('displays correct stats', () => {
    render(<Dashboard />);

    expect(screen.getByText('1')).toBeInTheDocument(); // Total problems
    expect(screen.getByText('1')).toBeInTheDocument(); // Solved
    expect(screen.getByText('0')).toBeInTheDocument(); // Unsolved
  });
});