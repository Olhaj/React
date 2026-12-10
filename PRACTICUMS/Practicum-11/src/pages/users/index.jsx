import { Link } from "react-router-dom";
import users from "../../data/users";
import styles from "./styles.module.css";

function Users() {
  return (
    <section className={styles.section}>
      <h1>Users</h1>
      <p className={styles.description}>Select a user to open their profile.</p>

      <ul className={styles.list}>
        {users.map((user) => (
          <li className={styles.item} key={user.id}>
            <Link to={`/users/${user.id}`}>
              <span>{user.name}</span>
              <span className={styles.arrow}>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Users;
