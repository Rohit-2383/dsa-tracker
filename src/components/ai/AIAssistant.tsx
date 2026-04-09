'use client';

import { useState, useCallback, memo } from 'react';
import { Problem } from '../../types';
import { Card, Button } from '../ui';

interface AIAssistantProps {
  problem: Problem;
}

const AIAssistant = memo(({ problem }: AIAssistantProps) => {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [pattern, setPattern] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAIRequest = useCallback(async (type: 'explain' | 'hint' | 'pattern') => {
    if (loading) return; // Prevent multiple requests

    setLoading(type);
    setError(null);

    try {
      const response = await fetch(`/api/ai/${type}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ problem: problem.title }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Clear previous results
      setExplanation(null);
      setHint(null);
      setPattern(null);

      // Set new result
      if (type === 'explain') setExplanation(data.explanation);
      else if (type === 'hint') setHint(data.hint);
      else if (type === 'pattern') setPattern(data.pattern);

    } catch (error) {
      console.error('AI request failed:', error);
      setError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(null);
    }
  }, [problem.title, loading]);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-6 text-text-primary">AI Assistant</h2>

      {error && (
        <Card className="mb-6 border-accent-danger/20">
          <p className="text-accent-danger">{error}</p>
        </Card>
      )}

      <div className="space-y-6">
        <div>
          <Button
            onClick={() => handleAIRequest('explain')}
            disabled={!!loading}
            className="mb-4"
          >
            {loading === 'explain' ? 'Loading...' : 'Explain Problem'}
          </Button>
          {explanation && (
            <Card>
              <h3 className="font-semibold text-text-primary mb-2">Explanation:</h3>
              <p className="text-text-secondary whitespace-pre-wrap">{explanation}</p>
            </Card>
          )}
        </div>

        <div>
          <Button
            variant="secondary"
            onClick={() => handleAIRequest('hint')}
            disabled={!!loading}
            className="mb-4"
          >
            {loading === 'hint' ? 'Loading...' : 'Get Hint'}
          </Button>
          {hint && (
            <Card>
              <h3 className="font-semibold text-text-primary mb-2">Hint:</h3>
              <p className="text-text-secondary whitespace-pre-wrap">{hint}</p>
            </Card>
          )}
        </div>

        <div>
          <Button
            variant="secondary"
            onClick={() => handleAIRequest('pattern')}
            disabled={!!loading}
            className="mb-4"
          >
            {loading === 'pattern' ? 'Loading...' : 'Identify Pattern'}
          </Button>
          {pattern && (
            <Card>
              <h3 className="font-semibold text-text-primary mb-2">Pattern:</h3>
              <p className="text-text-secondary whitespace-pre-wrap">{pattern}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
});

AIAssistant.displayName = 'AIAssistant';

export default AIAssistant;