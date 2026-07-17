import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId?: number;
}

// 建立一個 RTK Query 的 API slice
export const todosApi = createApi({
  reducerPath: "todosApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  tagTypes: ["Todos"],
  // 定義所有 API 方法
  endpoints: (builder) => ({
    // 取得所有待辦事項 (GET)
    getTodos: builder.query<Todo[], void>({
      query: () => "todos?_limit=10",
      // 資料快取的 tag 標記，方便後續自動重新整理。
      providesTags: (result) =>
        result
          ? [
              // 為每個待辦項目加上 tag
              ...result.map(({ id }) => ({ type: "Todos" as const, id })),
              // 代表整個待辦清單的 tag
              { type: "Todos" as const, id: "LIST" },
            ]
          : [{ type: "Todos" as const, id: "LIST" }],
    }),
    // 新增待辦事項 (POST)
    addTodo: builder.mutation<Todo, Partial<Todo>>({
      query: (body) => ({
        url: "todos",
        method: "POST",
        body, // 傳入待新增的 todo 資料
      }),
      // 執行後要讓哪些快取失效，這裡是讓 LIST 失效，強制重新抓取 getTodos。
      invalidatesTags: [{ type: "Todos", id: "LIST" }],
    }),
    // 切換待辦事項的完成狀態 (PATCH)
    toggleTodo: builder.mutation<Todo, Pick<Todo, "id" | "completed">>({
      query: ({ id, completed }) => ({
        url: `todos/${id}`,
        method: "PATCH", // 只更新 completed
        body: { completed },
      }),
      // 請求啟動時的副作用 (樂觀更新)
      async onQueryStarted({ id, completed }, { dispatch, queryFulfilled }) {
        // 只改「目前畫面正在顯示的」getTodos 快取，使用者瞬間看到打勾結果，體驗流暢。
        const patch = dispatch(
          todosApi.util.updateQueryData("getTodos", undefined, (draft) => {
            const item = draft.find((d) => d.id === id);
            if (item) item.completed = completed;
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      // 讓被修改的那一筆 todo 快取失效，重抓資料。
      invalidatesTags: (_r, _e, arg) => [{ type: "Todos", id: arg.id }],
    }),
    // 刪除待辦事項 (DELETE)
    deleteTodo: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `todos/${id}`,
        method: "DELETE",
      }),
      // 刪除後讓該項目快取失效
      invalidatesTags: (_r, _e, id) => [{ type: "Todos", id }],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useToggleTodoMutation,
  useDeleteTodoMutation,
} = todosApi;
