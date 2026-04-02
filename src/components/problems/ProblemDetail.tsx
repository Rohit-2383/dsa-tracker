
'use client';

import { useState, useCallback, memo } from 'react';
import { useParams } from 'next/navigation';
import { useProblemStore, useIsLoading } from '../../store/problemStore';
import AIAssistant from '../ai/AIAssistant';
import { Card, Button, Badge } from '../ui';

const ProblemDetail = memo(() => {
  const params = useParams();
  const problemId = params.id as string;
  const { getProblemById, incrementAttempt, setNotes } = useProblemStore();
  const isLoading = useIsLoading();

  const problem = getProblemById(problemId);

  const [notes, setNotesState] = useState(problem?.notes || '');

  const handleIncrementAttempt = useCallback(() => {
    if (problemId) {
      incrementAttempt(problemId);
    }
  }, [problemId, incrementAttempt]);

  const handleSaveNotes = useCallback(() => {
    if (problemId) {
      setNotes(problemId, notes);
    }
  }, [problemId, notes, setNotes]);

  const getDifficultyBadgeVariant = useCallback((difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
      default: return 'default';
    }
  }, []);

  if (!problem) {
    return (
      <Card className="p-8">
        <div className="text-center">
          <p className="text-text-secondary">Problem not found</p>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-text-primary mb-4">{problem.title}</h1>
        <div className="flex flex-wrap gap-4 mb-4">
          <Badge variant={getDifficultyBadgeVariant(problem.difficulty)}>
            {problem.difficulty}
          </Badge>
          <Badge variant="default">
            {problem.topic}
          </Badge>
          {problem.solved && (
            <Badge variant="success">
              Solved
            </Badge>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-text-secondary">
          <div>
            <span className="font-medium">Attempts:</span> {problem.attempts}
          </div>
          {problem.link && (
            <div>
              <span className="font-medium">Link:</span>{' '}
              <a
                href={problem.link}
                className="text-accent-primary hover:text-accent-primary/80 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${problem.title} in new tab`}
              >
                View Problem
              </a>
            </div>
          )}
          {problem.solvedAt && (
            <div>
              <span className="font-medium">Solved At:</span> {new Date(problem.solvedAt).toLocaleDateString()}
            </div>
          )}
          {problem.lastAttemptedAt && (
            <div>
              <span className="font-medium">Last Attempted:</span> {new Date(problem.lastAttemptedAt).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      <div className="mb-6">
        <Button onClick={handleIncrementAttempt} disabled={isLoading}>
          Increment Attempt
        </Button>
      </div>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold mb-4 text-text-primary">Notes</h2>
        <textarea
          value={notes}
          onChange={(e) => setNotesState(e.target.value)}
          className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-text-primary placeholder-text-muted focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 h-32 resize-none"
          placeholder="Add your notes here..."
          aria-label="Problem notes"
        />
        <Button onClick={handleSaveNotes} className="mt-4" disabled={isLoading}>
          Save Notes
        </Button>
      </Card>

      <AIAssistant problem={problem} />
    </div>
  );
});

ProblemDetail.displayName = 'ProblemDetail';

export default ProblemDetail;