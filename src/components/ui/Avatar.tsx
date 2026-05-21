import React from 'react';

type AvatarSize = 'sm' | 'md' | 'lg';

interface AvatarProps {
  src?: string;
  name: string;
  size?: AvatarSize;
  className?: string;
}

const sizeStyles: Record<AvatarSize, { container: string; text: string }> = {
  sm: { container: 'w-7 h-7', text: 'text-[10px]' },
  md: { container: 'w-9 h-9', text: 'text-sm' },
  lg: { container: 'w-12 h-12', text: 'text-lg' },
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export const Avatar: React.FC<AvatarProps> = ({ src, name, size = 'md', className = '' }) => {
  const { container, text } = sizeStyles[size];

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${container} rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`
        ${container} rounded-full bg-violet-700 flex items-center justify-center
        font-semibold text-white ${text} ${className}
      `}
    >
      {getInitials(name)}
    </div>
  );
};
