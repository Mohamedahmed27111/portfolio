import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.row}`}>
        <p>&copy; {new Date().getFullYear()} Mohamed Ahmed</p>
        <a href="#home" className="ulink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
