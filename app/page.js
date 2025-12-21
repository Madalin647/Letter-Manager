import ThemeToggle from "@/components/ThemeButton";
import styles from "./page.module.css";

export default function Home() {


  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ThemeToggle />
      </main>
    </div>
  );
}
