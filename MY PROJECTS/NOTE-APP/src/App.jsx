import styles from "./App.module.css";
import Header from "./components/header";
import NoteList from "./components/noteList";

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <NoteList />
    </div>
  );
}

export default App;
