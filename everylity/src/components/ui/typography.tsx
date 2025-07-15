import { cn } from '@/lib/utils';

export function H1({ className, ...props }: React.ComponentProps<'h1'>) {
  return <h1 className={cn(`scroll-m-20 text-4xl font-extrabold tracking-tight text-balance`, className)} {...props} />;
}

export function H2({ className, ...props }: React.ComponentProps<'h2'>) {
  return (
    <h2 className={cn(`scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0`, className)} {...props} />
  );
}

export function H3({ className, ...props }: React.ComponentProps<'h3'>) {
  return <h3 className={cn(`scroll-m-20 text-2xl font-semibold tracking-tight`, className)} {...props} />;
}

export function H4({ className, ...props }: React.ComponentProps<'h4'>) {
  return <h4 className={cn(`scroll-m-20 text-xl font-semibold tracking-tight`, className)} {...props} />;
}

export function P({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn(`leading-7 [&:not(:first-child)]:mt-1`, className)} {...props} />;
}

export function CHeader({ className, ...props }: React.ComponentProps<'h1'>) {
  return (
    <h1
      className={cn('scroll-m-20 pb-2 sm:text-5xl text-3xl font-semibold tracking-tight first:mt-0', className)}
      {...props}
    />
  );
}

export function CSmall({ className, ...props }: React.ComponentProps<'small'>) {
  return <small className={cn('text-xs leading-none font-normal', className)} {...props} />;
}
