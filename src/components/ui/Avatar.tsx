import Image from 'next/image';

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  className?: string;
}

export function Avatar({ src, alt = '', fallback = 'U', className = '' }: AvatarProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={32}
        height={32}
        className={`h-8 w-8 rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center ${className}`}>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {fallback[0].toUpperCase()}
      </span>
    </div>
  );
}
