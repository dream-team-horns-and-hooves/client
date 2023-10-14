import { ReactNode, HTMLAttributes } from "preact/compat";

export type CheckboxProps = {
  label?: string | ReactNode;

  checked?: boolean;

  disabled?: boolean;

  className?: string;
  checkIcon?: string;
  id: string;
} & HTMLAttributes<HTMLInputElement>;
