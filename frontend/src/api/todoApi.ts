import type { Todo } from "../types/Todo";

const API_URL = "http://localhost:8080/api/todos";

export async function getTodos(): Promise<Todo[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("TODO一覧の取得に失敗しました");
  }

  return response.json();
}

export async function createTodo(title: string): Promise<Todo> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      completed: false,
    }),
  });

  if (!response.ok) {
    throw new Error("TODO登録に失敗しました");
  }

  return response.json();
}