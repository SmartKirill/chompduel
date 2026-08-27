import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ButtonProps {
  className?: string;
}

export default function BackButton({ className }: ButtonProps) {
  return (
    <Link
      href="../"
      className={cn(
        'flex h-10 w-30 items-center justify-center rounded-2xl bg-blue-950 p-2 hover:scale-105 hover:bg-[#26090d]',
        className
      )}
    >
      ←Назад
    </Link>
  );
}
