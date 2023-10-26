import {Button} from "@/components";
import {useCoreContext} from "@/store/globalState";
import addImage from '@/assets/add-image.svg';
import crop from '@/assets/crop.svg';
import trim from '@/assets/trim.svg';
import addText from '@/assets/add-text.svg';
import deleteLine from '@/assets/delete.svg';
import preview from '@/assets/preview.svg';

import styles from "./styles.module.css";
import {PlayButton} from "@/components/PlayButton";
import {useEffect, useRef, useState} from "preact/compat";
import {Timeline} from "@/components/Timeline";

const videoData = {
  id: 16131,
  start: 0,
  end: 37280,
  duration: 932000,
  timescale: 25000,
  countChunks: 932
}
export const Scene = () => {
  const init = useRef(false);
  const ref = useRef<HTMLCanvasElement | null>(null);

  const { media, resources} = useCoreContext();
  const [active, setActive] = useState(false)
  const togglePlayer = () => setActive(prev => !prev)

  useEffect(() => {
    if (ref.current && !init.current) {
      const canvas = ref.current.transferControlToOffscreen();
      media.initialization(canvas);
      init.current = true;
    }
  }, [])

  return (
      <div className={styles.scene}>
        <div className={styles.previewWrapper}>
          <canvas ref={ref} width={800} height={450} className={styles.preview} id="preview-canvas"/>
          <PlayButton className={styles.play} active={active} hide={false} onClick={togglePlayer}/>
        </div>
        <div className={styles.timelineWrapper}>
          <Timeline data={videoData} />
        </div>
        <div className={styles.actions}>
          <Button alt='add image' icon={addImage} onClick={() => console.log('1')}/>
          <Button alt='crop' icon={crop} disabled onClick={() => console.log('1')}/>
          <Button alt='trim' icon={trim} disabled onClick={() => console.log('1')}/>
          <Button alt='add text' icon={addText} disabled onClick={() => console.log('1')}/>
          <Button alt='delete line' icon={deleteLine} disabled onClick={() => console.log('1')}/>
          <Button alt='preview' icon={preview} onClick={() => console.log('1')}/>
        </div>
      </div>
  );
}
