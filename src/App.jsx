import { useState, useMemo, useCallback } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';

import VideoBackground from './components/VideoBackground';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import StatsRow from './components/StatsRow';
import SidebarPanel from './components/SidebarPanel';
import AddTaskBar from './components/AddTaskBar';
import TaskCard from './components/TaskCard';
import EmptyState from './components/EmptyState';

/* ── Seed Data ─────────────────────────────────────────────── */
const SEED_TASKS = [
  {
    id: crypto.randomUUID(),
    title: 'Build responsive hero section with HLS video background',
    priority: 'high',
    tag: 'CSS',
    done: false,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: crypto.randomUUID(),
    title: 'Implement authentication flow with JWT tokens',
    priority: 'high',
    tag: 'Backend',
    done: false,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: crypto.randomUUID(),
    title: 'Set up React Query for server state management',
    priority: 'medium',
    tag: 'React',
    done: true,
    createdAt: Date.now() - 86400000 * 1,
  },
  {
    id: crypto.randomUUID(),
    title: 'Write unit tests for API endpoints',
    priority: 'medium',
    tag: 'Testing',
    done: false,
    createdAt: Date.now() - 86400000 * 1,
  },
  {
    id: crypto.randomUUID(),
    title: 'Design dark-themed glass card components',
    priority: 'low',
    tag: 'Design',
    done: true,
    createdAt: Date.now(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Configure CI/CD pipeline with GitHub Actions',
    priority: 'low',
    tag: 'DevOps',
    done: false,
    createdAt: Date.now(),
  },
];

export default function App() {
  const [tasks, setTasks] = useState(SEED_TASKS);
  const [filter, setFilter] = useState('all');
  const [activeTag, setActiveTag] = useState(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');

  /* ── Handlers ────────────────────────────────────────────── */
  const addTask = useCallback(({ title, priority, tag }) => {
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        priority,
        tag,
        done: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const editTask = useCallback((id, newTitle) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
  }, []);

  /* ── Derived List ────────────────────────────────────────── */
  const filteredTasks = useMemo(() => {
    let list = tasks;

    // Status filter
    if (filter === 'active') list = list.filter((t) => !t.done);
    if (filter === 'done') list = list.filter((t) => t.done);

    // Tag filter
    if (activeTag) list = list.filter((t) => t.tag === activeTag);

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.tag.toLowerCase().includes(q) ||
          t.priority.includes(q)
      );
    }

    // Sort
    list = [...list].sort((a, b) => {
      if (sort === 'newest') return b.createdAt - a.createdAt;
      if (sort === 'oldest') return a.createdAt - b.createdAt;
      if (sort === 'priority') {
        const order = { high: 0, medium: 1, low: 2 };
        return order[a.priority] - order[b.priority];
      }
      if (sort === 'alpha') return a.title.localeCompare(b.title);
      return 0;
    });

    return list;
  }, [tasks, filter, activeTag, search, sort]);

  /* ── Empty state message ─────────────────────────────────── */
  const emptyMsg = useMemo(() => {
    if (search) return `No tasks matching "${search}".`;
    if (activeTag) return `No tasks tagged "${activeTag}".`;
    if (filter === 'done') return 'No completed tasks yet. Start checking things off!';
    if (filter === 'active') return 'No active tasks. Add one above to get started.';
    return 'Your task list is empty. Start building your coding career!';
  }, [search, activeTag, filter]);

  return (
    <>
      {/* Video Background */}
      <VideoBackground />

      {/* Navigation */}
      <Navigation />

      {/* App Shell */}
      <div className="app-wrapper">
        <main className="main-content" id="main-content">
          {/* Hero */}
          <HeroSection />

          {/* Stats */}
          <StatsRow tasks={tasks} />

          {/* Todo Section */}
          <section
            className="todo-section"
            id="todo-section"
            aria-label="Task manager"
          >
            {/* Sidebar */}
            <SidebarPanel
              tasks={tasks}
              filter={filter}
              setFilter={setFilter}
              activeTag={activeTag}
              setActiveTag={setActiveTag}
            />

            {/* Main Todo Panel */}
            <div className="todo-main" id="todo-main-panel">
              {/* Add Task */}
              <AddTaskBar onAdd={addTask} />

              {/* Search + Sort bar */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div className="search-bar" style={{ flex: 1 }} role="search">
                  <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
                  <input
                    id="task-search-input"
                    type="search"
                    placeholder="Search tasks…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search tasks"
                  />
                </div>
                <select
                  id="task-sort-select"
                  className="sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sort tasks"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="priority">Priority</option>
                  <option value="alpha">A → Z</option>
                </select>
              </div>

              {/* Section header */}
              <div className="section-header">
                <h2 className="section-title" id="tasks-list-heading">
                  {filter === 'done' ? 'Completed' : filter === 'active' ? 'In Progress' : 'All Tasks'}
                  <span className="section-count">{filteredTasks.length}</span>
                </h2>
              </div>

              {/* Task List */}
              <div
                className="tasks-list"
                id="tasks-list"
                role="list"
                aria-labelledby="tasks-list-heading"
                aria-live="polite"
              >
                {filteredTasks.length === 0 ? (
                  <EmptyState message={emptyMsg} />
                ) : (
                  filteredTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={toggleTask}
                      onDelete={deleteTask}
                      onEdit={editTask}
                    />
                  ))
                )}
              </div>
            </div>
          </section>
        </main>

        <footer className="app-footer" id="app-footer">
          Built with <span>CodeNest</span> · Career-Ready Curriculum · {new Date().getFullYear()}
        </footer>
      </div>
    </>
  );
}
