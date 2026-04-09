'use client';

import { useParams } from 'next/navigation';
import { useProblemStore } from '../../../store/problemStore';
import ProblemDetail from '../../../components/problems/ProblemDetail';

export default function ProblemPage() {
  const { id } = useParams();
  const { problems } = useProblemStore();
  const problem = problems.find(p => p.id === id);

  if (!problem) {
    return <div>Problem not found</div>;
  }

  return <ProblemDetail problem={problem} />;
}