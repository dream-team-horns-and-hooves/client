import {Resources, Scene, Filters} from "@/widgets";
import {useCoreContext} from "@/store/globalState";
import {Text} from "@/widgets/Scene/consts";
import {File, Modal} from "@/components";
import {onImportFile} from "@/store/utils";
import importFile from "@/assets/add-file.svg";

import styles from "./styles.module.css";

export const Home = () => {
  const {resources, isAnyFileLoaded} = useCoreContext();

  return (
    <>
      <Resources/>
      <Scene/>
      <Filters/>
      <Modal onShow={false} text={Text.placeholderLabel}>
        <div className={styles.modalContent}>
          <span className={styles.modalTitle}>{Text.placeholderLabel}</span>
          <File
            className={styles.modalButton}
            alt="import"
            onClick={onImportFile(resources)}
            icon={importFile}
            title={Text.placeholderButton}
            size='55px'
          />
        </div>
      </Modal>
    </>
  )
}