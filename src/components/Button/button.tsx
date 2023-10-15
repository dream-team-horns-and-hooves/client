import {ButtonProps} from "./types";
import classNames from "classnames";

import styles from './styles.module.css'

export const Button = ({title, icon, onClick, className, size = '27px', disabled, type = 'base'}: ButtonProps) => {
  if (type === 'file') {
    return (
        <label className={classNames(className, styles.button)}>
          {icon && <img src={icon} alt="delete" width={size} height={size}/>}
          <input type="file" id="import-file" onChange={onClick}/>
        </label>
    )
  }
  return (
    <div
      role='button'
      className={classNames(className, styles.button, {[styles.disabled]: disabled})}
      onClick={onClick}
    >
      {icon && <img src={icon} alt="delete" width={size} height={size}/>}
      {title}
    </div>
  )
}