import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { TodoFilter } from './components/TodoFilter';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
  } = useTodos();

  const hasCompleted = todos.some((todo) => todo.completed);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-2">
            Tasks
          </h1>
          <p className="text-gray-500 text-lg">
            Stay organized and focused on what matters.
          </p>
        </header>

        <TodoInput onAdd={addTodo} />

        <div className="mt-8 bg-white rounded-xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
          <div className="divide-y divide-gray-100">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))
            ) : (
              <div className="p-12 text-center">
                <p className="text-gray-400 text-lg italic">
                  No tasks found. Add one above!
                </p>
              </div>
            )}
          </div>

          {(todos.length > 0 || filter !== 'all') && (
            <TodoFilter
              activeCount={activeCount}
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
              hasCompleted={hasCompleted}
            />
          )}
        </div>

        <footer className="mt-12 text-center text-gray-400 text-sm">
          <p>Double-click to edit a todo (coming soon!)</p>
          <p className="mt-1">Built with React + TypeScript + Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
