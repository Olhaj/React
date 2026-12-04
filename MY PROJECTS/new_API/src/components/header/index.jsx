import styles from "./styles.module.css";
import logo from "../../assets/icon/logo.svg";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header_logo}>
        <a href="#">
          <img src={logo} alt="Logo" />
        </a>
      </div>
      <nav className={styles.header_nav}>
        <a className={styles.header_link} href="#">
          Главная
        </a>
        <div className={styles.line}></div>
        <a className={styles.header_link} href="#">
          Музыка
        </a>
        <div className={styles.line}></div>
        <a className={styles.header_link} href="#">
          Сообщества
        </a>
        <div className={styles.line}></div>
        <a className={styles.header_link} href="#">
          Друзья
        </a>
      </nav>
    </header>
  );
}

export default Header;
