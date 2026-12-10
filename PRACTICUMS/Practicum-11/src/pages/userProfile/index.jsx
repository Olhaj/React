import { Link, useParams } from "react-router-dom";
import users from "../../data/users";
import styles from "./styles.module.css";

function UserProfile() {
  const { userId } = useParams();
  const user = users.find((item) => item.id === Number(userId));

  if (!user) {
    return (
      <section className={styles.card}>
        <h1>User not found</h1>
        <Link to="/users">Return to the list</Link>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <p className={styles.label}>User profile:</p>
      <h1>{user.name}</h1>
      <p>
        <strong>Age:</strong> {user.age}
      </p>
      <p>
        <strong>About me:</strong> {user.bio}
      </p>
      <Link to="/users">← Back to users</Link>
    </section>
  );
}

export default UserProfile;
