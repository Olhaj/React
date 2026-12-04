import { useEffect, useState } from "react";
import { PostsContext } from "../context/PostsContext";

const API_URL = "https://6b127c32346a7b14ea751974.mockapi.io";
const POSTS_URL = `${API_URL}/posts`;
const PAGE_SIZE = 3;

// Загружает страницу постов с API.
async function requestPostsPage(page) {
  const response = await fetch(`${POSTS_URL}?page=${page}&limit=${PAGE_SIZE}`);

  if (!response.ok) {
    throw new Error("Не удалось загрузить посты.");
  }

  return response.json();
}

// Хранит данные и передаёт их вложенным компонентам.
function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  // Загружает первую страницу при запуске приложения.
  useEffect(() => {
    let isActive = true;

    async function loadInitialPosts() {
      try {
        const result = await requestPostsPage(1);

        if (!isActive) return;

        const items = Array.isArray(result) ? result : [];
        setPosts(items);
        setHasMore(items.length === PAGE_SIZE);
      } catch (requestError) {
        if (isActive) {
          setError(requestError.message || "Ошибка соединения с сервером.");
        }
      } finally {
        if (isActive) setLoading(false);
      }
    }

    loadInitialPosts();

    return () => {
      isActive = false;
    };
  }, []);

  // Загружает следующую страницу и добавляет её к текущему списку.
  async function loadMore() {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    setError("");

    try {
      const nextPage = page + 1;
      const result = await requestPostsPage(nextPage);
      const items = Array.isArray(result) ? result : [];

      setPosts((currentPosts) => [...currentPosts, ...items]);
      setPage(nextPage);
      setHasMore(items.length === PAGE_SIZE);
    } catch (requestError) {
      setError(requestError.message || "Ошибка соединения с сервером.");
    } finally {
      setLoadingMore(false);
    }
  }

  // Создаёт пост и добавляет ответ сервера в начало списка.
  async function createPost(postData) {
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(POSTS_URL, {
        method: "POST",
        body: JSON.stringify(postData),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Не удалось опубликовать пост.");
      }

      const createdPost = await response.json();
      setPosts((currentPosts) => [createdPost, ...currentPosts]);

      return true;
    } catch (requestError) {
      setError(requestError.message || "Ошибка соединения с сервером.");
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  // Удаляет пост с сервера и затем убирает его из списка.
  async function deletePost(id) {
    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(`${POSTS_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Не удалось удалить пост.");
      }

      setPosts((currentPosts) =>
        currentPosts.filter((post) => String(post.id) !== String(id)),
      );
    } catch (requestError) {
      setError(requestError.message || "Ошибка соединения с сервером.");
    } finally {
      setDeletingId(null);
    }
  }

  // Значения, которые Provider отдаёт списку постов и форме.
  const value = {
    posts,
    page,
    hasMore,
    loading,
    loadingMore,
    submitting,
    deletingId,
    error,
    loadMore,
    createPost,
    deletePost,
  };

  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}

export default PostsProvider;
