import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

export type SakuraButtonVariant = 'primary' | 'secondary' | 'paper' | 'ghost' | 'danger';
export type SakuraButtonSize = 'sm' | 'md' | 'touch';

export interface SakuraButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SakuraButtonVariant;
  size?: SakuraButtonSize;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
}

export function SakuraButton({
  variant = 'secondary',
  size = 'md',
  className = '',
  type = 'button',
  ref,
  children,
  ...rest
}: SakuraButtonProps) {
  const variantClass = `sakura-btn-${variant}`;
  const sizeClass = `sakura-btn-${size}`;

  return (
    <button
      ref={ref}
      type={type}
      className={`sakura-btn ${variantClass} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
