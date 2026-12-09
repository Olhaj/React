import styles from "./styles.module.css";
import user_logo from "../../assets/icon/user_logo.svg";

// Показывает один пост; удаление выполняет Provider через переданную функцию.
function PostCard({ post, onDelete, deleting }) {
  return (
    <article className={styles.post_card}>
      <div className={styles.post_author}>
        <img src={user_logo} alt="User logo" />
        <span>User logo</span>
      </div>

      <div className={styles.post_content}>
        <h2>{post.title}</h2>
        <p>{post.text}</p>
      </div>

      <div className={styles.post_actions}>
        <span className={styles.post_id}>id {post.id}</span>

        <button
          className={styles.delete_button}
          type="button"
          onClick={() => onDelete(post.id)}
          disabled={deleting}
        >
          {deleting ? "Удаление…" : "Удалить"}
        </button>
      </div>
    </article>
  );
}

export default PostCard;
