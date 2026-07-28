const variantClasses = {
  accent: 'theme-panel rounded-3xl border p-6',
  dashed: 'theme-border-dashed rounded-3xl border border-dashed p-6',
  default: 'theme-panel rounded-3xl border p-6',
  strong: 'theme-panel-strong rounded-[2rem] border p-7 sm:p-8',
} as const;

type EditorialCardProps = {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variantClasses;
};

export function EditorialCard({
  children,
  className = '',
  variant = 'default',
}: EditorialCardProps) {
  return (
    <article className={`${variantClasses[variant]} ${className}`}>
      {children}
    </article>
  );
}
