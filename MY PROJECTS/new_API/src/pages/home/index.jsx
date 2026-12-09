import styles from "./styles.module.css";
import PostsProvider from "../../providers/index";
import Header from "../../components/header/index";
import PostList from "../../components/postList/index";
import PostForm from "../../components/postForm/index";

function Home() {
  return (
    <PostsProvider>
      <div className={styles.app_shell} id="home">
        <Header />
        <main className={styles.workspace}>
          <PostList />
          <PostForm />
        </main>
      </div>
    </PostsProvider>
  );
}

export default Home;
