import { useCoreContext } from "@/context/globalState";
import styles from "./LeftMenu.module.scss";
import { Checkbox } from "../shared/CheckBox/CheckBox";
import { useSignal } from "@preact/signals";
import classNames from "classnames";
import { onDeleteFile, onCopyFile, onImportFile } from "@/context/handlers";

export const LeftMenu = () => {
  const { resources, isAnyFileLoaded } = useCoreContext();
  const chosen = useSignal<string[]>([]);

  const onChooseItem = (e: Event) => {
    const el = e.target as HTMLInputElement;
    const { id } = el;

    chosen.value = chosen.value.includes(id) ? chosen.value.filter((el) => el !== id) : [...chosen.value, id];
  };

  return (
    <div className={styles.asideMenu}>
      <span className={styles.title}>Ресурсы</span>
      <ul className={styles.resources}>
        {resources.value.map((res, idx) => {
          const uniqueId = res.name;
          return (
            <li key={`${res.name}_${idx}`}>
              <span className={styles.text}>{res.name}</span>
              <Checkbox id={uniqueId} checked={chosen.value.includes(uniqueId)} onChange={onChooseItem} />
            </li>
          );
        })}
      </ul>
      <div className={classNames(styles.actions, { [styles.hidden]: !isAnyFileLoaded.value })}>
        <label className={classNames(styles.action, styles.addNewFile)}>
          <input type="file" id="import-file" onChange={onImportFile(resources)} />
        </label>
        <button onClick={onDeleteFile(resources, chosen)} className={classNames(styles.action, styles.deleteFile)} />
        <button onClick={onCopyFile(resources, chosen)} className={classNames(styles.action, styles.copyFile)} />
      </div>
    </div>
  );
};
