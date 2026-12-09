import { useState } from "react";
import styles from "./styles.module.css";
import { usePosts } from "../../context/index";
import user_logo from "../../assets/icon/user_logo.svg";

// Показывает поля создания поста и отправляет их в Provider.
function PostForm() {
  const { createPost, submitting } = usePosts();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  // Отправляет заголовок и текст; при успехе очищает поля.
  async function handleSubmit(event) {
    event.preventDefault();

    const created = await createPost({
      title: title.trim(),
      text: text.trim(),
    });

    if (created) {
      setTitle("");
      setText("");
    }
  }

  return (
    <section
      className={styles.composer_panel}
      aria-labelledby="composer-heading"
    >
      <h2 id="composer-heading">Написать пост</h2>

      <form className={styles.composer} onSubmit={handleSubmit}>
        <div className={styles.composer_avatar} aria-hidden="true">
          <img src={user_logo} alt="User logo" />
        </div>

        <div className={styles.composer_fields}>
          <label htmlFor="post-title">Заголовок</label>
          <input
            id="post-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Заголовок"
            maxLength={100}
            required
          />

          <label htmlFor="post-text">Текст поста</label>
          <textarea
            id="post-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Введите текст…"
            maxLength={1000}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Публикация…" : "Публикация"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default PostForm;
