import { useEffect, useState } from "react";
import { PostsContext } from "../context/index";

const API_URL = "https://6b127c32346a7b14ea751974.mockapi.io";
const POSTS_URL = `${API_URL}/posts`;
const PAGE_SIZE = 3;

// Загружает все посты, сортирует от новых к старым и возвращает нужную страницу.
async function requestPostsPage(page) {
  const response = await fetch(POSTS_URL);

  if (!response.ok) {
    throw new Error("Не удалось загрузить посты.");
  }

  const result = await response.json();
  const allPosts = Array.isArray(result) ? result : [];

  const sortedPosts = [...allPosts].sort((a, b) => {
    const dateDifference =
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

    // Если даты одинаковые или отсутствуют, сравнивает ID.
    if (Number.isFinite(dateDifference) && dateDifference !== 0) {
      return dateDifference;
    }

    return String(b.id).localeCompare(String(a.id), undefined, {
      numeric: true,
    });
  });

  const startIndex = (page - 1) * PAGE_SIZE;
  return sortedPosts.slice(startIndex, startIndex + PAGE_SIZE);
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

  // Переходит на выбранную страницу и показывает её посты.
  async function loadPage(nextPage) {
    if (loadingMore || nextPage < 1 || (!hasMore && nextPage > page)) {
      return;
    }

    setLoadingMore(true);
    setError("");

    try {
      const result = await requestPostsPage(nextPage);
      const items = Array.isArray(result) ? result : [];

      // На последней странице не оставляет пустой список и скрывает «Дальше».
      if (items.length === 0 && nextPage > 1) {
        setHasMore(false);
        return;
      }

      setPosts(items);
      setPage(nextPage);
      setHasMore(items.length === PAGE_SIZE);
    } catch (requestError) {
      setError(requestError.message || "Ошибка соединения с сервером.");
    } finally {
      setLoadingMore(false);
    }
  }

  // Показывает предыдущую страницу.
  function loadPrevious() {
    if (page > 1) loadPage(page - 1);
  }

  // Показывает следующую страницу.
  function loadNext() {
    if (hasMore) loadPage(page + 1);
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

      await response.json();

      const result = await requestPostsPage(1);
      const firstPage = Array.isArray(result) ? result : [];

      setPosts(firstPage);
      setPage(1);
      setHasMore(firstPage.length === PAGE_SIZE);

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
    loadPage,
    loadPrevious,
    loadNext,
    createPost,
    deletePost,
  };

  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}

export default PostsProvider;
