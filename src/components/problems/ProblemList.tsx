'use client';

import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useFilteredProblems, useFilters, useProblemStore, useIsLoading, useError } from '../../store/problemStore';
import { debounce } from '../../utils/debounce';
import { Card, Button, Input, Badge } from '../ui';

const ProblemList = () => {
  const filteredProblems = useFilteredProblems();
  const filters = useFilters();
  const { setFilters, addProblem, toggleSolved } = useProblemStore();
  const isLoading = useIsLoading();
  const error = useError();

  const [searchInput, setSearchInput] = useState(filters.search);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProblem, setNewProblem] = useState({
    title: '',
    difficulty: 'easy' as 'easy' | 'medium' | 'hard',
    topic: '',
    link: '',
  });

  const debouncedSetSearch = useMemo(
    () => debounce((value: string) => setFilters({ search: value }), 300),
    [setFilters]
  );

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    debouncedSetSearch(value);
  }, [debouncedSetSearch]);

  const handleAddProblem = useCallback(() => {
    if (newProblem.title && newProblem.topic) {
      addProblem({
        ...newProblem,
        solved: false,
        attempts: 0,
      });
      setNewProblem({ title: '', difficulty: 'easy', topic: '', link: '' });
      setShowAddForm(false);
    }
  }, [newProblem, addProblem]);

  const handleToggleSolved = useCallback((id: string) => {
    toggleSolved(id);
  }, [toggleSolved]);

  const getDifficultyBadgeVariant = useCallback((difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
      default: return 'default';
    }
  }, []);

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <p className="text-accent-danger mb-4">Error: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-text-primary">Problems</h1>
        <Button onClick={() => setShowAddForm(!showAddForm)} disabled={isLoading}>
          {showAddForm ? 'Cancel' : 'Add Problem'}
        </Button>
      </div>

      {showAddForm && (
        <Card className="mb-6">
          <h2 className="text-xl font-semibold mb-4 text-text-primary">Add New Problem</h2>
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Problem Title"
              value={newProblem.title}
              onChange={(e) => setNewProblem({ ...newProblem, title: e.target.value })}
              required
              aria-label="Problem title"
            />
            <select
              value={newProblem.difficulty}
              onChange={(e) => setNewProblem({ ...newProblem, difficulty: e.target.value as any })}
              className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
              aria-label="Difficulty level"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            <Input
              type="text"
              placeholder="Topic"
              value={newProblem.topic}
              onChange={(e) => setNewProblem({ ...newProblem, topic: e.target.value })}
              required
              aria-label="Problem topic"
            />
            <Input
              type="text"
              placeholder="Link (optional)"
              value={newProblem.link}
              onChange={(e) => setNewProblem({ ...newProblem, link: e.target.value })}
              aria-label="Problem link"
            />
            <Button onClick={handleAddProblem} className="w-full" disabled={isLoading}>
              Add Problem
            </Button>
          </div>
        </Card>
      )}

      {/* Filters */}
      <Card className="mb-6">
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Search problems..."
            value={searchInput}
            onChange={handleSearchChange}
            aria-label="Search problems"
          />
          <div className="flex flex-wrap gap-4">
            <select
              value={filters.difficulty}
              onChange={(e) => setFilters({ difficulty: e.target.value as any })}
              className="bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
              aria-label="Filter by difficulty"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ status: e.target.value as any })}
              className="bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
              aria-label="Filter by status"
            >
              <option value="all">All Status</option>
              <option value="solved">Solved</option>
              <option value="unsolved">Unsolved</option>
            </select>
            <select
              value={filters.topic}
              onChange={(e) => setFilters({ topic: e.target.value })}
              className="bg-bg-primary border border-border-subtle rounded-lg px-3 py-2 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
              aria-label="Filter by topic"
            >
              <option value="all">All Topics</option>
              <option value="array">Array</option>
              <option value="string">String</option>
              <option value="tree">Tree</option>
              <option value="graph">Graph</option>
              <option value="dp">Dynamic Programming</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Problem List */}
      {isLoading ? (
        <Card className="p-8">
          <div className="text-center">
            <p className="text-text-secondary">Loading problems...</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4" role="list" aria-label="Problems list">
          {filteredProblems.length === 0 ? (
            <Card className="p-8">
              <div className="text-center">
                <p className="text-text-secondary">No problems found matching your filters.</p>
              </div>
            </Card>
          ) : (
            filteredProblems.map((problem) => (
              <Card key={problem.id} role="listitem">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <Link
                      href={`/problems/${problem.id}`}
                      className="text-lg font-medium text-accent-primary hover:text-accent-primary/80 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-secondary rounded"
                      aria-label={`View details for ${problem.title}`}
                    >
                      {problem.title}
                    </Link>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant={getDifficultyBadgeVariant(problem.difficulty)}>
                        {problem.difficulty}
                      </Badge>
                      <span className="text-text-secondary text-sm">
                        Topic: {problem.topic}
                      </span>
                      <span className="text-text-secondary text-sm">
                        Attempts: {problem.attempts}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant={problem.solved ? 'secondary' : 'primary'}
                    onClick={() => handleToggleSolved(problem.id)}
                    disabled={isLoading}
                    aria-label={problem.solved ? 'Mark as unsolved' : 'Mark as solved'}
                  >
                    {problem.solved ? 'Solved' : 'Mark Solved'}
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ProblemList;