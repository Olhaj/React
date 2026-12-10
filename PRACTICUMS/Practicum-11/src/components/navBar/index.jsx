import { Link } from "react-router-dom";
import styles from "./styles.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link className={styles.logo} to="/">
        React Practicum
      </Link>

      <div className={styles.links}>
        <Link to="/">Главная</Link>
        <Link to="/users">Пользователи</Link>
      </div>
    </nav>
  );
}

export default Navbar;
