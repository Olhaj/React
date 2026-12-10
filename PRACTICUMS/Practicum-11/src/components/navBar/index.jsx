import { Link } from "react-router-dom";
import styles from "./styles.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link className={styles.logo} to="/">
        Database
      </Link>

      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </div>
    </nav>
  );
}

export default Navbar;
