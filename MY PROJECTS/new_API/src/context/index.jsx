import { createContext, useContext } from "react";

// Здесь Provider будет передавать данные постов дочерним компонентам.
export const PostsContext = createContext(null);

// Даёт компонентам доступ к данным PostsContext.
export function usePosts() {
  const context = useContext(PostsContext);

  if (!context) {
    throw new Error("usePosts нужно использовать внутри PostsProvider.");
  }

  return context;
}
