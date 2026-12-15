import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import { checklistItems } from '../data/preparations';
import { CHECKLIST_STORAGE_KEY } from '../pages/PreparationsPage';

describe('PreparationsPage checklist & Payments subsection', () => {
  const requiredCount = checklistItems.filter((item) => item.priority === 'required').length;

  it('tracks readiness ONLY for required items, persists all checkboxes in localStorage, uses neutral Payments pill, and renders Payments links with ZERO IBANs', async () => {
    const user = userEvent.setup();
    const { unmount, container } = render(
      <MemoryRouter initialEntries={['/preparations']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(new RegExp(`Обязательные документы: 0 из ${requiredCount}`)),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Желательно/i).length).toBeGreaterThan(0);

    // Payments jump pill uses neutral non-selected styling (bg-white)
    const paymentsJumpBtn = screen.getByRole('button', {
      name: /Оплаты \(640 zł, 100 zł, 17 zł\)/i,
    });
    expect(paymentsJumpBtn.classList.contains('bg-white')).toBe(true);
    expect(paymentsJumpBtn.classList.contains('bg-indigo-50')).toBe(false);

    const resetBtn = screen.getByRole('button', { name: /Сбросить чек-лист/i });
    expect(resetBtn).toBeDisabled();

    // Verify Payments subsection links (e.g., Małopolska infoopt.pl/oplaty/ & Warsaw MUW)
    expect(screen.getByRole('link', { name: /infoopt\.pl\/oplaty/i })).toHaveAttribute(
      'href',
      'https://infoopt.pl/oplaty/',
    );
    expect(
      screen.getByRole('link', { name: /migrant\.wsc\.mazowieckie\.pl/i }),
    ).toHaveAttribute('href', 'https://migrant.wsc.mazowieckie.pl/pl/wskazowki/oplaty');

    // No 26-digit IBANs on page
    expect((container.textContent ?? '').replace(/\s+/g, '')).not.toMatch(/\d{26}/);

    // Clicking a recommended/optional item does NOT increment the required readiness bar, but enables reset
    const recommendedCheckbox = screen.getByRole('checkbox', {
      name: /Справка ZUS US-7 за последние 3 года/i,
    });
    await user.click(recommendedCheckbox);
    expect(
      screen.getByText(new RegExp(`Обязательные документы: 0 из ${requiredCount}`)),
    ).toBeInTheDocument();
    expect(resetBtn).toBeEnabled();

    // Clicking 2 required items advances the required readiness bar to 2 of 10
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);

    expect(
      screen.getByText(new RegExp(`Обязательные документы: 2 из ${requiredCount}`)),
    ).toBeInTheDocument();

    const stored = JSON.parse(window.localStorage.getItem(CHECKLIST_STORAGE_KEY) ?? '{}') as Record<
      string,
      boolean
    >;
    expect(stored['chk-passport']).toBe(true);
    expect(stored['chk-photo']).toBe(true);
    expect(stored['chk-zus-us7']).toBe(true);

    unmount();
    render(
      <MemoryRouter initialEntries={['/preparations']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(new RegExp(`Обязательные документы: 2 из ${requiredCount}`)),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Сбросить чек-лист/i }));
    expect(
      screen.getByText(new RegExp(`Обязательные документы: 0 из ${requiredCount}`)),
    ).toBeInTheDocument();
  });

  it('recovers cleanly from corrupt or array localStorage values', () => {
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, '["not-a-map"]');
    const { unmount } = render(
      <MemoryRouter initialEntries={['/preparations']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(new RegExp(`Обязательные документы: 0 из ${requiredCount}`)),
    ).toBeInTheDocument();
    unmount();

    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, '{invalid json');
    render(
      <MemoryRouter initialEntries={['/preparations']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(new RegExp(`Обязательные документы: 0 из ${requiredCount}`)),
    ).toBeInTheDocument();
  });
});
