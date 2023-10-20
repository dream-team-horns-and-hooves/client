import cn from "classnames";
import {FileProps} from "@/components/File/types";
import buttonStyle from "@/components/Button/styles.module.css";

import fileStyle from "./styles.module.css";

export const File = ({title, icon, onClick, className, size = '27px', alt}: FileProps) => (
  <label className={cn(className, buttonStyle.button, fileStyle.file)}>
    {icon && <img src={icon} alt={alt} width={size} height={size}/>}
    <input type="file" id="import-file" onChange={onClick}/>
    {title}
  </label>
)