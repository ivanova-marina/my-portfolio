const widthClasses = {
  narrow: 'max-w-4xl',
  standard: 'max-w-5xl',
  wide: 'max-w-7xl',
} as const;

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
  width?: keyof typeof widthClasses;
};

export function PageShell({
  children,
  className = '',
  width = 'standard',
}: PageShellProps) {
  return (
    <main className='flex-1'>
      <div
        className={`mx-auto flex w-full ${widthClasses[width]} flex-col gap-12 px-6 pb-10 pt-12 sm:px-10 lg:px-16 lg:pb-14 lg:pt-14 ${className}`}
      >
        {children}
      </div>
    </main>
  );
}
