import { Button } from './ds'
import { defaultsOf } from './spec'
import spec from './Button.props.json'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link' | 'christy'

export interface ButtonBlockProps {
  label?: string
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  fullWidth?: boolean
  /** UnifyApps: emitOnClick. */
  onClick?: () => void
}

export default function ButtonBlock(props: ButtonBlockProps) {
  const { label, variant, size, disabled, fullWidth, onClick } = { ...defaultsOf(spec), ...props } as ButtonBlockProps
  return (
    <Button variant={variant} size={size} disabled={disabled} fullWidth={fullWidth} onClick={() => onClick?.()}>
      {label}
    </Button>
  )
}
