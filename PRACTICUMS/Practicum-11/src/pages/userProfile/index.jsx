import { Link, useParams } from "react-router-dom";
import users from "../../data/users";
import styles from "./styles.module.css";

function UserProfile() {
  const { userId } = useParams();
  const user = users.find((item) => item.id === Number(userId));

  if (!user) {
    return (
      <section className={styles.card}>
        <h1>Пользователь не найден</h1>
        <Link to="/users">Вернуться к списку</Link>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <p className={styles.label}>Профиль пользователя</p>
      <h1>{user.name}</h1>
      <p>
        <strong>Возраст:</strong> {user.age}
      </p>
      <p>
        <strong>О себе:</strong> {user.bio}
      </p>
      <Link to="/users">← Назад к пользователям</Link>
    </section>
  );
}

export default UserProfile;
