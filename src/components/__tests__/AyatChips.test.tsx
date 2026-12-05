import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Bagian } from '../../types/content';
import { AyatChips } from '../AyatChips';

const BAGIAN: Bagian[] = Array.from({ length: 7 }, (_, index) => ({
  label: `Ayat ${index + 1}`,
  nomor: index + 1,
  arab: 'ا',
  latin: 'a',
  arti: 'a',
}));

afterEach(() => {
  cleanup();
});

describe('AyatChips', () => {
  it('tidak merender apa pun bila hanya ada satu bagian', () => {
    const { container } = render(
      <AyatChips bagian={[BAGIAN[0]!]} activeIndex={0} onChange={() => undefined} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('merender pil geser dan tombol ayat dengan aria-pressed aktif', () => {
    const { container } = render(
      <AyatChips bagian={BAGIAN} activeIndex={0} onChange={() => undefined} />,
    );

    expect(container.querySelector('.pill')).not.toBeNull();

    const group = screen.getByRole('group', { name: 'Pilih ayat' });
    const buttons = screen.getAllByRole('button');

    expect(buttons).toHaveLength(7);
    expect(screen.getByRole('button', { name: 'Ayat 1' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Ayat 2' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(group).toBeInTheDocument();
  });

  it('memanggil onChange dengan indeks saat tombol ayat diklik', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<AyatChips bagian={BAGIAN} activeIndex={0} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'Ayat 3' }));

    expect(onChange).toHaveBeenCalledWith(2);
  });
});
