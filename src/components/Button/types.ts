export interface ButtonProps{
  title?: string
  icon?: string
  className?: string
  size?: string
  disabled?: boolean
  type?: 'base' | 'file'
  onClick: (e: Event) => void
}