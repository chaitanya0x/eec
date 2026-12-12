import { useState } from 'react';

interface EecClubLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<EecClubLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-20 h-20',
  xl: 'w-44 h-44 sm:w-52 sm:h-52',
};

export default function EecClubLogo({ size = 'sm', className = '' }: EecClubLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-white ring-1 ring-slate-200 dark:ring-white/20 shadow-md shadow-slate-900/10 dark:shadow-black/40 shrink-0 flex items-center justify-center ${SIZE_CLASSES[size]} ${className}`}
    >
      {!failed ? (
        <img
          src="/assets/aistudio/entreprenuer_586f0da3.jpeg"
          alt="Eluru Entrepreneur Club official emblem"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-[50%_49%] scale-[1.36] select-none"
        />
      ) : (
        <span className="font-display font-extrabold text-xs text-slate-900 tracking-tight">
          EEC
        </span>
      )}
    </div>
  );
}
