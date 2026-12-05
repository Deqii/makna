import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Varian } from '../../types/content';
import { VariantPicker } from '../VariantPicker';

const VARIAN: Varian[] = [
  {
    id: 'versi-a',
    label: 'Versi A',
    bagian: [{ arab: 'a', latin: 'a', arti: 'a' }],
  },
  {
    id: 'versi-b',
    label: 'Versi B',
    bagian: [{ arab: 'b', latin: 'b', arti: 'b' }],
  },
];

afterEach(() => {
  cleanup();
});

describe('VariantPicker', () => {
  it('tidak merender apa pun bila hanya ada satu varian', () => {
    const { container } = render(
      <VariantPicker varian={[VARIAN[0]!]} activeId="versi-a" onChange={() => undefined} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('merender tombol versi dengan aria-pressed sesuai pilihan aktif', () => {
    render(<VariantPicker varian={VARIAN} activeId="versi-a" onChange={() => undefined} />);

    const group = screen.getByRole('group', { name: 'Versi bacaan' });
    expect(screen.getByRole('button', { name: 'Versi A' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Versi B' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(group).toBeInTheDocument();
  });

  it('memanggil onChange dengan id varian saat tombol diklik', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<VariantPicker varian={VARIAN} activeId="versi-a" onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'Versi B' }));

    expect(onChange).toHaveBeenCalledWith('versi-b');
  });
});
