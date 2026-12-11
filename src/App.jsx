import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection.jsx';
import { Header } from './components/Header.jsx';
import { NotesSection } from './components/NotesSection.jsx';
import { TaskSection } from './components/TaskSection.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';

const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Explore the task filters and search bar',
    category: 'Learning',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Try toggling dark mode from the top navigation',
    category: 'Personal',
    priority: 'Low',
    completed: true,
  },
  {
    id: 'task-3',
    title: 'Customize src/App.jsx to make this website your own',
    category: 'Work',
    priority: 'High',
    completed: false,
  },
];

const INITIAL_NOTES = [
  {
    id: 'note-1',
    title: 'Welcome to Dayflow',
    content: 'Your tasks and notes stay saved in browser localStorage with no backend server.',
    createdAt: 'Sample note',
  },
];

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('tasks');
  const [theme, setTheme] = useLocalStorage('dayflow_theme', 'light');
  const [tasks, setTasks] = useLocalStorage('dayflow_tasks', INITIAL_TASKS);
  const [notes, setNotes] = useLocalStorage('dayflow_notes', INITIAL_NOTES);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function addTask({ title, category, priority }) {
    setTasks((prev) => [
      { id: createId('task'), title, category, priority, completed: false },
      ...prev,
    ]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function editTask(id, newTitle) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title: newTitle } : task))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((task) => !task.completed));
  }

  function addNote({ title, content }) {
    const createdAt = new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
    setNotes((prev) => [{ id: createId('note'), title, content, createdAt }, ...prev]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  function resetDemoData() {
    setTasks(INITIAL_TASKS);
    setNotes(INITIAL_NOTES);
    setActiveTab('tasks');
  }

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main className="container main-content">
        {activeTab === 'tasks' && (
          <TaskSection
            tasks={tasks}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onEditTask={editTask}
            onDeleteTask={deleteTask}
            onClearCompleted={clearCompleted}
          />
        )}

        {activeTab === 'notes' && (
          <NotesSection
            notes={notes}
            onAddNote={addNote}
            onDeleteNote={deleteNote}
          />
        )}

        {activeTab === 'about' && <AboutSection onResetDemoData={resetDemoData} />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Dayflow — Simple React Website (No Backend)</span>
          <span>Saved locally in browser storage</span>
        </div>
      </footer>
    </div>
  );
}

