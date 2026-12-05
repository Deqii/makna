import type { SVGProps } from 'react';

export type IconName =
  | 'moon'
  | 'type'
  | 'cr'
  | 'cl'
  | 'book'
  | 'copy'
  | 'eye'
  | 'bulb'
  | 'check'
  | 'pencil'
  | 'cap'
  | 'globe'
  | 'msg'
  | 'scale'
  | 'oct';

const PATHS = {
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  type: 'M3 19 8 6l5 13M4.8 15h6.4M15 19l2.5-6.5L20 19M16 17h3',
  cr: 'm9 6 6 6-6 6',
  cl: 'm15 6-6 6 6 6',
  book: 'M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  eye: 'M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4 9.5 6a14 14 0 0 1-2.5 3.2M6.6 6.7C4.4 8.1 2.9 10.2 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.3 4-.8M9.9 9.9a3 3 0 0 0 4.2 4.2',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
  check: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 12l3 3 5-6',
  pencil: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
  cap: 'M22 10 12 5 2 10l10 5zM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 10v6',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18',
  msg: 'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z',
  scale: 'M12 3v18M5 7h14M5 7l-3 8a3 3 0 0 0 6 0zM19 7l-3 8a3 3 0 0 0 6 0zM8 21h8',
} satisfies Record<Exclude<IconName, 'oct'>, string>;

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  name: IconName;
};

function joinClasses(...values: Array<string | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function Icon({ name, className, ...rest }: IconProps) {
  if (name === 'oct') {
    return (
      <svg
        className={joinClasses('i', 'oct', className)}
        viewBox="0 0 18 18"
        aria-hidden="true"
        {...rest}
      >
        <rect x="3" y="3" width="12" height="12" />
        <rect x="3" y="3" width="12" height="12" transform="rotate(45 9 9)" />
      </svg>
    );
  }

  return (
    <svg className={joinClasses('i', className)} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d={PATHS[name]} />
    </svg>
  );
}
