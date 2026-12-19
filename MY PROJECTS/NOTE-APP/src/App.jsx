import styles from "./App.module.css";
import Footer from "./components/footer";
import Header from "./components/header";
import NoteList from "./components/noteList";
import Main from "./components/main/index";

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <Main>
        <NoteList />
      </Main>
      <Footer />
    </div>
  );
}

export default App;
