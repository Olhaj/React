import styles from "./styles.module.css";
import { usePosts } from "../../context/index";
import PostCard from "../postCard/index";

function PostList() {
  // Получает список, состояния загрузки и действия из Provider.
  const {
    posts,
    loading,
    loadingMore,
    hasMore,
    error,
    deletingId,
    deletePost,
    page,
    loadPrevious,
    loadNext,
  } = usePosts();

  return (
    <section className={styles.posts_panel} aria-labelledby="posts-heading">
      <h1 id="posts-heading">Список постов</h1>

      {error && (
        <p className={styles.status_message_error} role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className={styles.status_message}>Загружаем посты…</p>
      ) : posts.length === 0 ? (
        <p className={styles.status_message}>Постов пока нет. Напиши первый!</p>
      ) : (
        <div className={styles.post_list}>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={deletePost}
              deleting={String(deletingId) === String(post.id)}
            />
          ))}
        </div>
      )}

      <div className={styles.pagination}>
        {page > 1 && (
          <button
            className={`${styles.button} ${styles.previous_button}`}
            type="button"
            onClick={loadPrevious}
            disabled={loadingMore}
          >
            Назад
          </button>
        )}

        {hasMore && (
          <button
            className={`${styles.button} ${styles.next_button}`}
            type="button"
            onClick={loadNext}
            disabled={loadingMore}
          >
            {loadingMore ? "Загрузка…" : "Дальше"}
          </button>
        )}
      </div>
    </section>
  );
}

export default PostList;
