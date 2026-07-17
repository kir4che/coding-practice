import { useState } from "react";
import {
  useGetTodosQuery,
  useToggleTodoMutation,
  useDeleteTodoMutation,
  useAddTodoMutation,
} from "./features/api/todosApi";

export default function App() {
  const {
    data: todos,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [toggleTodo] = useToggleTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const [title, setTitle] = useState("");

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {JSON.stringify(error)}</p>;

  return (
    <div
      style={{ maxWidth: 600, margin: "24px auto", fontFamily: "system-ui" }}
    >
      <h1>RTKQ Todos</h1>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!title.trim()) return;
          await addTodo({ title, completed: false, userId: 1 });
          setTitle("");
        }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
        />
        <button type="submit">Add</button>
        <button type="button" onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Refreshing…" : "Refetch"}
        </button>
      </form>

      <ul>
        {todos?.map((t) => (
          <li
            key={t.id}
            style={{ display: "flex", gap: 8, alignItems: "center" }}
          >
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTodo({ id: t.id, completed: !t.completed })}
            />
            <span
              style={{ textDecoration: t.completed ? "line-through" : "none" }}
            >
              {t.title}
            </span>
            <button
              onClick={() => deleteTodo(t.id)}
              style={{ marginLeft: "auto" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
