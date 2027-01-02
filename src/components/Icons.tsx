import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export function HeartIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg {...base} {...props} fill={filled ? 'currentColor' : 'none'}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...base} {...props} fill="currentColor" stroke="none">
      <path d="M8 5.7a1 1 0 0 1 1.52-.85l9.1 5.8a1.6 1.6 0 0 1 0 2.7l-9.1 5.8A1 1 0 0 1 8 18.3V5.7Z" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function RefreshIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 11a8 8 0 0 0-14.6-3.6L4 9M4 4v5h5M4 13a8 8 0 0 0 14.6 3.6L20 15M20 20v-5h-5" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base} {...props} fill="currentColor" stroke="none">
      <path d="M12 1.8c.38 5.6 4.5 9.82 10.2 10.2-5.7.38-9.82 4.6-10.2 10.2C11.62 16.6 7.5 12.38 1.8 12 7.5 11.62 11.62 7.4 12 1.8Z" />
    </svg>
  );
}

export function BurstIcon(props: IconProps) {
  return (
    <svg {...base} {...props} fill="currentColor" stroke="none">
      <path d="M12 0.8c.5 3.6 1.7 6 3.6 7.6 1.6 1.9 4 3.1 7.6 3.6-3.6.5-6 1.7-7.6 3.6-1.9 1.6-3.1 4-3.6 7.6-.5-3.6-1.7-6-3.6-7.6-1.9-1.6-4.3-3.1-7.6-3.6 3.3-.5 5.7-1.7 7.6-3.6C10.3 6.8 11.5 4.4 12 .8Z" transform="translate(0 0.6)" />
    </svg>
  );
}

export function StampIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="5.2" />
      <path d="M12 7.8v2.2M12 14v2.2M7.8 12H10M14 12h2.2" />
    </svg>
  );
}

export function MusicIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="16" cy="16" r="3" />
    </svg>
  );
}

export function FlameIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.6c.7 3.9 4.6 5.5 4.6 10.1a4.6 4.6 0 0 1-9.2 0c0-1.9.8-3.2 2-4.4.6 1 1.3 1.6 2.1 2 .2-2.8-.5-5.3.5-7.7Z" />
      <path d="M12 17.6c-1.3 0-2.2-.9-2.2-2.1 0-1 .5-1.6 1.2-2.4.4.6.9.9 1.4 1.2.7.6 1.5 1.1 1.5 1.9 0 .8-.8 1.4-1.9 1.4Z" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg {...base} {...props} fill="currentColor" stroke="none">
      <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
      <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
    </svg>
  );
}
