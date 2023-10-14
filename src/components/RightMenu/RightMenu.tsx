import { useCoreContext } from "@/context/globalState";
import styles from "./RightMenu.module.scss";
export const RightMenu = () => {
  // const { counterRight } = useCoreContext();

  // const onChange = () => counterRight.value++;

  return (
    <div className={styles.asideMenu}>
      <span className={styles.title}>Фильтры</span>
    </div>
  );
};
