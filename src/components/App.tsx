import styles from "./App.module.scss";
import { signal } from "@preact/signals";

const count = signal(0);

export function App() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>ClipCraft</div>
      </header>
      <main className={styles.main}>
        <section>Hello from ClipCraft client</section>

        <button class={styles.button} onClick={() => count.value++}>
          {count}
        </button>
      </main>
    </>
  );
}
