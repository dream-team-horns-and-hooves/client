import {ReactNode} from "react";

export interface ModalProps {
  children: ReactNode
  text: string
  onShow: boolean
  onClose?: () => void
}