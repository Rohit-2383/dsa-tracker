import { memo } from 'react';
import { Card } from '../ui';

interface StatsCardProps {
  title: string;
  value: string | number;
}

const StatsCard = memo(({ title, value }: StatsCardProps) => {
  return (
    <Card>
      <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-2">
        {title}
      </h3>
      <p className="text-3xl font-semibold text-text-primary">
        {value}
      </p>
    </Card>
  );
});

StatsCard.displayName = 'StatsCard';

export default StatsCard;