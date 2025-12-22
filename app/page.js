import styles from "./page.module.css";
import Main from "@/components/Main";

export default function Home() {


  return (
    <div className={styles.page}>
      <Main className={styles.main}>
        <h1>Welcome to Letter Manager</h1>
      </Main>
    </div>
  );
}
