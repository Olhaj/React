import styles from "./styles.module.css";

function Home() {
  return (
    <section className={styles.card}>
      <p className={styles.label}>React Practicum 11</p>
      <h1>Добро пожаловать!</h1>
      <p>Открой раздел «Пользователи», чтобы посмотреть список и профили.</p>
    </section>
  );
}

export default Home;
