import { useCoreContext } from "@/context/globalState";
import styles from "./MainArea.module.scss";
import cn from "classnames";
import classNames from "classnames";
import { onImportFile } from "@/context/handlers";

export const MainArea = () => {
  const { resources, isAnyFileLoaded } = useCoreContext();

  return (
    <div className={styles.mainArea}>
      <div className={styles.previewWrapper}>
        <canvas className={styles.preview} id="preview-canvas" />
        <div className={classNames(styles.importAction, { [styles.hidden]: isAnyFileLoaded.value })}>
          <span className={styles.initialText}>Чтобы начать, импортируйте видео</span>
          <input type="file" id="import-file" onChange={onImportFile(resources)} />

          <label className={cn(styles.button, styles.importButton)} for="import-file">
            Импортировать
          </label>
        </div>
      </div>
    </div>
  );
};
