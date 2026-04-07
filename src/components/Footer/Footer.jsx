import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>SF</span>
        <p className={styles.copy}>© {new Date().getFullYear()} Sammy Francis. All rights reserved.</p>
        <div className={styles.socials}>
          <a href="https://instagram.com/sammyfrancis" target="_blank" rel="noopener noreferrer">@sammyfrancis</a>
          <a href="https://instagram.com/thesammyfrancis" target="_blank" rel="noopener noreferrer">@thesammyfrancis</a>
        </div>
      </div>
    </footer>
  );
}
