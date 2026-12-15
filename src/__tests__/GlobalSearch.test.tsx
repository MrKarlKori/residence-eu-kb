import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

describe('GlobalSearch', () => {
  it('mounts a single combobox, supports keyboard navigation & Escape, and routes to Voivodeship tabs', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Single responsive search input (no duplicate mount)
    const searchInput = screen.getByRole('combobox', { name: /Поиск по базе знаний/i });
    await user.type(searchInput, 'Нижнесилезское');

    const options = await screen.findAllByRole('option');
    expect(options.length).toBeGreaterThan(0);

    // Keyboard navigation: ArrowDown + Enter selects first result (Dolnośląskie)
    await user.keyboard('{ArrowDown}{Enter}');

    expect(
      screen.getByRole('heading', { name: /Общение с ужендом и этап после децизии/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Urząd Miejski Wrocławia/i)).toBeInTheDocument();

    // Escape closes the dropdown
    await user.type(searchInput, 'ponaglenie');
    expect(await screen.findByRole('listbox')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
