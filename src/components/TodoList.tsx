import { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const stored = localStorage.getItem("todos");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text: string) => {
    if (!text.trim()) return;
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text: text.trim(), completed: false }]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { todos, addTodo, toggleTodo, deleteTodo };
}

export default function TodoList() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [input, setInput] = useState("");

  const activeTodos = todos.filter((t) => !t.completed);
  const finishedTodos = todos.filter((t) => t.completed);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo(input);
      setInput("");
    }
  };

  return (
    <div className="mx-auto w-full max-w-lg space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Todo App</h1>
        <p className="text-sm text-muted-foreground">
          {activeTodos.length} aktive opgaver
        </p>
      </div>

      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Tilføj en ny opgave og tryk Enter..."
        className="h-12 text-base"
      />

      {todos.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">Ingen opgaver endnu</p>
      ) : (
        <div className="space-y-6">
          {activeTodos.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Aktive</h2>
              <ul className="space-y-1">
                {activeTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
                ))}
              </ul>
            </section>
          )}

          {finishedTodos.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Færdige</h2>
              <ul className="space-y-1">
                {finishedTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function TodoItem({ todo, onToggle, onDelete }: { todo: Todo; onToggle: (id: string) => void; onDelete: (id: string) => void }) {
  return (
    <li className="group flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3 transition-colors hover:bg-accent">
      <Checkbox checked={todo.completed} onCheckedChange={() => onToggle(todo.id)} />
      <span className={`flex-1 text-sm ${todo.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
        {todo.text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
        onClick={() => onDelete(todo.id)}
      >
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </li>
  );
}
