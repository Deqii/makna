import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { StepRail } from '../StepRail';

afterEach(() => {
  cleanup();
});

describe('StepRail', () => {
  it('menampilkan 11 langkah dan menandai langkah aktif dengan aria-current=step', () => {
    render(
      <MemoryRouter>
        <StepRail activeUrutan={2} />
      </MemoryRouter>,
    );

    const rail = screen.getByLabelText('Alur sholat');
    const links = within(rail).getAllByRole('link');

    expect(links).toHaveLength(11);
    expect(within(rail).getByRole('link', { name: /Al-Fatihah/ })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(within(rail).getByRole('link', { name: /Iftitah/ })).not.toHaveAttribute(
      'aria-current',
    );
  });
});
