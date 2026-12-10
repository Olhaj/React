import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/index";
import Users from "./pages/users/index";
import UserProfile from "./pages/userProfile";
import NavBar from "./components/navBar";
import styles from "./styles.module.css";

function App() {
  return (
    <div className={styles.app}>
      <NavBar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:userId" element={<UserProfile />} />
          <Route path="*" element={<h1>Страница не найдена</h1>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
