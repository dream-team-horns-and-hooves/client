import { useCoreContext } from "@/store/globalState";
import { List, Button, File } from "@/components";
import { useSignal } from "@preact/signals";
import cn from "classnames";
import { onDeleteFile, onCopyFile, onImportFile } from "@/store/handlers";
import deleteFile from '@/assets/delete-file.svg'
import copyFile from '@/assets/copy-file.svg'
import importFile from '@/assets/add-file.svg'

import styles from "./styles.module.css";

export const Resources = () => {
  const { resources, isAnyFileLoaded } = useCoreContext();
  const chosen = useSignal<string[]>([]);

  const onChooseItem = (e: Event) => {
    const el = e.target as HTMLInputElement;
    const { id } = el;

    chosen.value = chosen.value.includes(id) ? chosen.value.filter((el) => el !== id) : [...chosen.value, id];
  };

  const disabledBtn = chosen.value.length === 0;

  return (
    <div className={styles.wrapper}>
      {!isAnyFileLoaded.value && (
        <span className={styles.title}>Ресурсы</span>
      )}
      <List resources={resources} chosen={chosen} onChoose={onChooseItem}/>
      <div className={cn(styles.actions)}>
        <File onClick={onImportFile(resources)} icon={importFile} alt='import'/>
        <Button disabled={disabledBtn} onClick={onDeleteFile(resources, chosen)} icon={deleteFile} alt='delete'/>
        <Button disabled={disabledBtn} onClick={onCopyFile(resources, chosen)} icon={copyFile} alt='copy'/>
      </div>
    </div>
  );
};
