import { labelFont } from '@/app/fonts';

type TagListProps = {
  className?: string;
  itemClassName?: string;
  items: string[];
};

export function TagList({
  className = '',
  itemClassName = '',
  items,
}: TagListProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((item) => (
        <span
          key={item}
          className={`${labelFont.className} theme-tag rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] ${itemClassName}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
