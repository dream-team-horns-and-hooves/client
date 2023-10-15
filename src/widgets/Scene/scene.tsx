import styles from "./styles.module.css";
import {Button} from "@/components";

export const Scene = () => (
  <div className={styles.scene}>
    <div className={styles.previewWrapper}>
      <canvas className={styles.preview} id="preview-canvas"/>
    </div>
    <div className={styles.timelineWrapper}>
      TimeLine
    </div>
    <div className={styles.actions}>
      <Button title="BTN" onClick={() => console.log('1')} />
      <Button title="BTN" onClick={() => console.log('1')} />
      <Button title="BTN" onClick={() => console.log('1')} />
      <Button title="BTN" onClick={() => console.log('1')} />
      <Button title="BTN" onClick={() => console.log('1')} />
      <Button title="BTN" onClick={() => console.log('1')} />
    </div>
  </div>
);
