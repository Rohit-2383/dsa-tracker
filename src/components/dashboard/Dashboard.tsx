'use client';

import { memo } from 'react';
import { useProblems } from '../../store/problemStore';
import { getStats } from '../../utils/statsUtils';
import StatsCard from './StatsCard';
import { Card } from '../ui';

const Dashboard = memo(() => {
  const problems = useProblems();
  const stats = getStats(problems);

  return (
    <div>
      <h1 className="text-3xl font-semibold text-text-primary mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Total Problems" value={stats.total} />
        <StatsCard title="Solved" value={stats.solved} />
        <StatsCard title="Unsolved" value={stats.unsolved} />
        <StatsCard title="Accuracy" value={`${(stats.accuracy * 100).toFixed(1)}%`} />
      </div>
      <Card>
        <h2 className="text-xl font-semibold mb-4 text-text-primary">Difficulty Breakdown</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Easy</span>
            <span className="text-text-primary font-medium">{stats.difficultyBreakdown.easy}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Medium</span>
            <span className="text-text-primary font-medium">{stats.difficultyBreakdown.medium}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Hard</span>
            <span className="text-text-primary font-medium">{stats.difficultyBreakdown.hard}</span>
          </div>
        </div>
      </Card>
    </div>
  );
});

Dashboard.displayName = 'Dashboard';

export default Dashboard;