import styles from "./styles.module.css";

function Home() {
  return (
    <section className={styles.card}>
      <p className={styles.label}>Database</p>
      <h1>Welcome!</h1>
      <p>Open the "Users" section to view the list and profiles.</p>
    </section>
  );
}

export default Home;
