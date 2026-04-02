import { Problem } from '../types';

export const getStats = (problems: Problem[]) => {
  const total = problems.length;
  const solved = problems.filter(p => p.solved).length;
  const unsolved = total - solved;
  const totalAttempts = problems.reduce((sum, p) => sum + p.attempts, 0);
  const accuracy = totalAttempts > 0 ? solved / totalAttempts : 0;

  const difficultyBreakdown = {
    easy: problems.filter(p => p.difficulty === 'easy').length,
    medium: problems.filter(p => p.difficulty === 'medium').length,
    hard: problems.filter(p => p.difficulty === 'hard').length,
  };

  return {
    total,
    solved,
    unsolved,
    accuracy,
    difficultyBreakdown,
  };
};