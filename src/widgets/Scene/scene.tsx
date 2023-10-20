import {Button, File, Modal} from "@/components";
import {onImportFile} from "@/store/handlers";
import {useCoreContext} from "@/store/globalState";
import importFile from '@/assets/add-file.svg'

import {Text} from "./consts";
import styles from "./styles.module.css";

export const Scene = () => {
  const {resources, isAnyFileLoaded} = useCoreContext();

  return (
    <>
      <div className={styles.scene}>
        <div className={styles.previewWrapper}>
          <canvas className={styles.preview} id="preview-canvas"/>
        </div>
        <div className={styles.timelineWrapper}>
          TimeLine
        </div>
        <div className={styles.actions}>
          <Button alt='btn' title="BTN" onClick={() => console.log('1')}/>
          <Button alt='btn' title="BTN" onClick={() => console.log('1')}/>
          <Button alt='btn' title="BTN" onClick={() => console.log('1')}/>
          <Button alt='btn' title="BTN" onClick={() => console.log('1')}/>
          <Button alt='btn' title="BTN" onClick={() => console.log('1')}/>
          <Button alt='btn' title="BTN" onClick={() => console.log('1')}/>
        </div>
      </div>
      <Modal onShow={isAnyFileLoaded.value} text={Text.placeholderLabel}>
        <div className={styles.modalContent}>
          <span className={styles.modalTitle}>{Text.placeholderLabel}</span>
          <File
            className={styles.modalBTN}
            alt="import"
            onClick={onImportFile(resources)}
            icon={importFile}
            title={Text.placeholderButton}
            size='55px'
          />
        </div>
      </Modal>
    </>
  );
}
