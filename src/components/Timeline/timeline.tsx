import cn from "classnames";
import {useState} from "preact/compat";
import {Button} from "@/components";
import show from '@/assets/show.svg';
import hide from '@/assets/hide.svg';

import {TimelineProps} from "./types";
import styles from './styles.module.css'

export const Timeline = ({ data }: TimelineProps) => {
  const [isShow, setIsShow] = useState(true);
  const toggleTimeline = () => {
    setIsShow(prev => !prev);
  }

  return (
    <>
      <div className={styles.timelineWrapper}>
      <Button className={cn(styles.toggle, {[styles.hide]: isShow})} alt='toggle' icon={isShow ? hide : show} onClick={toggleTimeline}/>
        <div className={styles.timeline}>
          timeline
        </div>
      </div>
    </>
  )
}