import { HTMLAttributes } from "preact/compat";

export type CheckBoxProps = {
  checked?: boolean;
  id: string;
} & HTMLAttributes<HTMLInputElement>;
