import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Problem, Filters } from '../types';

interface ProblemStore {
  problems: Problem[];
  filters: Filters;
  isLoading: boolean;
  error: string | null;
  addProblem: (problem: Omit<Problem, 'id'>) => void;
  updateProblem: (id: string, updates: Partial<Problem>) => void;
  deleteProblem: (id: string) => void;
  toggleSolved: (id: string) => void;
  incrementAttempt: (id: string) => void;
  setNotes: (id: string, notes: string) => void;
  setFilters: (filters: Partial<Filters>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getProblemById: (id: string) => Problem | undefined;
  getFilteredProblems: () => Problem[];
}

// Selectors for better performance
export const useProblems = () => useProblemStore((state) => state.problems);
export const useFilters = () => useProblemStore((state) => state.filters);
export const useIsLoading = () => useProblemStore((state) => state.isLoading);
export const useError = () => useProblemStore((state) => state.error);
export const useFilteredProblems = () => useProblemStore((state) => state.getFilteredProblems());

const initialFilters: Filters = {
  search: '',
  difficulty: 'all',
  status: 'all',
  topic: 'all',
};

const initialProblems: Problem[] = [
  {
    id: '1',
    title: 'Two Sum',
    difficulty: 'easy',
    topic: 'array',
    solved: false,
    attempts: 0,
  },
  {
    id: '2',
    title: 'Valid Anagram',
    difficulty: 'easy',
    topic: 'string',
    solved: false,
    attempts: 0,
  },
  {
    id: '3',
    title: 'Top K Frequent Elements',
    difficulty: 'medium',
    topic: 'array',
    solved: false,
    attempts: 0,
  },
  {
    id: '4',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'medium',
    topic: 'string',
    solved: false,
    attempts: 0,
  },
  {
    id: '5',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'hard',
    topic: 'array',
    solved: false,
    attempts: 0,
  },
];

// Utility functions
const generateId = (): string => Date.now().toString() + Math.random().toString(36).substr(2, 9);

const validateProblem = (problem: Partial<Problem>): boolean => {
  return !!(problem.title && problem.topic && problem.difficulty);
};

export const useProblemStore = create<ProblemStore>()(
  persist(
    (set, get) => ({
      problems: initialProblems,
      filters: initialFilters,
      isLoading: false,
      error: null,

      addProblem: (problem: Omit<Problem, 'id'>) => {
        if (!validateProblem(problem)) {
          set({ error: 'Invalid problem data' });
          return;
        }

        set((state) => ({
          problems: [
            ...state.problems,
            { ...problem, id: generateId() },
          ],
          error: null,
        }));
      },

      updateProblem: (id: string, updates: Partial<Problem>) => {
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
          error: null,
        }));
      },

      deleteProblem: (id: string) => {
        set((state) => ({
          problems: state.problems.filter((p) => p.id !== id),
          error: null,
        }));
      },

      toggleSolved: (id: string) => {
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id
              ? {
                  ...p,
                  solved: !p.solved,
                  solvedAt: !p.solved ? new Date().toISOString() : undefined,
                }
              : p
          ),
          error: null,
        }));
      },

      incrementAttempt: (id: string) =>
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id
              ? {
                  ...p,
                  attempts: p.attempts + 1,
                  lastAttemptedAt: new Date().toISOString(),
                }
              : p
          ),
          error: null,
        })),

      setNotes: (id: string, notes: string) =>
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id ? { ...p, notes } : p
          ),
          error: null,
        })),

      setFilters: (filters: Partial<Filters>) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
          error: null,
        })),

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setError: (error: string | null) => {
        set({ error });
      },

      getProblemById: (id: string) => {
        return get().problems.find((p) => p.id === id);
      },

      getFilteredProblems: () => {
        const { problems, filters } = get();
        return problems.filter((problem) => {
          const matchesSearch = filters.search === '' ||
            problem.title.toLowerCase().includes(filters.search.toLowerCase()) ||
            problem.topic.toLowerCase().includes(filters.search.toLowerCase());
          const matchesDifficulty = filters.difficulty === 'all' ||
            problem.difficulty === filters.difficulty;
          const matchesStatus = filters.status === 'all' ||
            (filters.status === 'solved' && problem.solved) ||
            (filters.status === 'unsolved' && !problem.solved);
          const matchesTopic = filters.topic === 'all' ||
            problem.topic === filters.topic;
          return matchesSearch && matchesDifficulty && matchesStatus && matchesTopic;
        });
      },
    }),
    {
      name: 'problem-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        problems: state.problems,
        filters: state.filters,
      }),
    }
  )
);