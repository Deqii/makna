import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon, type IconName } from '../Icon';

const iconNames: IconName[] = [
  'moon',
  'type',
  'cr',
  'cl',
  'book',
  'copy',
  'eye',
  'bulb',
  'check',
  'pencil',
  'cap',
  'globe',
  'msg',
  'scale',
  'oct',
];

describe('Icon', () => {
  it('merender semua 15 ikon sebagai svg', () => {
    const { container } = render(
      <>
        {iconNames.map((name) => (
          <Icon key={name} name={name} />
        ))}
      </>,
    );

    expect(container.querySelectorAll('svg')).toHaveLength(15);
  });

  it('merender path sesuai prototipe untuk ikon moon', () => {
    const { container } = render(<Icon name="moon" />);

    expect(container.querySelector('path')?.getAttribute('d')).toBe(
      'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
    );
  });

  it('merender ikon oct sebagai dua rect dengan class oct', () => {
    const { container } = render(<Icon name="oct" />);

    const svg = container.querySelector('svg');
    expect(svg?.classList.contains('oct')).toBe(true);
    expect(container.querySelectorAll('rect')).toHaveLength(2);
  });
});
