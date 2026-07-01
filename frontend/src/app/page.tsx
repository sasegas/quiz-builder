import Link from "next/dist/client/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Link href="/quizzes">
          <button>Quizzes</button>
        </Link>
      </main>
    </div>
  );
}
