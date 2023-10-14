import styles from "./App.module.scss";

import { RightMenu } from "./RightMenu";
import { MainArea } from "./MainArea";
import { LeftMenu } from "./LeftMenu";
import { GlobalState } from "@/context/globalState";

function _App() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>ClipCraft</div>
      </header>
      <main className={styles.main}>
        <LeftMenu />
        <MainArea />
        <RightMenu />
      </main>
    </>
  );
}

export const App = () => (
  <GlobalState>
    <_App />
  </GlobalState>
);
