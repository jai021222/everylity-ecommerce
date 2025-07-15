import { cn } from '@/lib/utils';

interface IProps {
  children: string;
  className?: string;
}

export function H1({ children, className }: IProps) {
  return (
    <h1 className={`scroll-m-20 text-4xl font-extrabold tracking-tight text-balance ${className ? className : ''}`}>
      {children}
    </h1>
  );
}

export function H2({ children, className }: IProps) {
  return (
    <h2 className={`scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0 ${className ? className : ''}`}>
      {children}
    </h2>
  );
}

export function H3({ children, className }: IProps) {
  return (
    <h3 className={`scroll-m-20 text-2xl font-semibold tracking-tight ${className ? className : ''}`}>{children}</h3>
  );
}

export function H4({ children, className }: IProps) {
  return (
    <h4 className={`scroll-m-20 text-xl font-semibold tracking-tight ${className ? className : ''}`}>{children}</h4>
  );
}

export function P({ children, className }: IProps) {
  return <p className={`leading-7 [&:not(:first-child)]:mt-1 ${className ? className : ''}`}>{children}</p>;
}

export function CHeader({ children }: IProps) {
  return <h1 className="scroll-m-20 pb-2 sm:text-5xl text-3xl font-semibold tracking-tight first:mt-0">{children}</h1>;
}

export function CSmall({ className, ...props }: React.ComponentProps<'small'>) {
  return <small className={cn('text-xs leading-none font-normal', className)} {...props} />;
}
