import styles from "./CheckBox.module.scss";
import { CheckboxProps } from "./CheckBox.props";
import IconDefault from "@/assets/check-icon.svg";
import classNames from "classnames";
import { forwardRef } from "preact/compat";

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked, className, id, label, disabled, checkIcon, ...props }, ref) => {
    return (
      <label className={classNames(styles.checkbox, disabled && "disabled", className)}>
        <span className={classNames(styles.checkboxRoot, { [styles.active]: checked })}>
          <input
            type="checkbox"
            checked={checked}
            disabled={disabled}
            id={id}
            {...props}
            className={styles.checkboxInput}
            ref={ref}
          />
          {checked && <img src={checkIcon ?? IconDefault} />}
        </span>

        {label && <>{typeof label === "string" ? <span className={styles.label}>{label}</span> : label}</>}
      </label>
    );
  }
);
