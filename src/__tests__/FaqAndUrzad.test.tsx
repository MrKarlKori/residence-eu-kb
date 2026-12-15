import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

describe('FAQ deep linking & Urząd Voivodeship tabs', () => {
  it('auto-opens the target FAQ item (including Corner Cases) via RFC-safe ?id= and legacy #id deep links', () => {
    const { unmount: unmount1 } = render(
      <MemoryRouter initialEntries={['/faq?id=b1-proof']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(/Надёжнее всего принимаются государственный сертификат B1/i),
    ).toBeInTheDocument();
    unmount1();

    const { unmount: unmount2 } = render(
      <MemoryRouter initialEntries={['/faq#fee-refund']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(/гербовый сбор 640 zł за разрешение на пребывание резидента ЕС не подлежит возврату/i),
    ).toBeInTheDocument();
    unmount2();

    render(
      <MemoryRouter initialEntries={['/faq?id=cc-pesel-ukr-cukr']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(/Art\. 213 ust\. 1 pkt 1 lit\. e Ustawy o cudzoziemcach/i),
    ).toBeInTheDocument();
  });

  it('filters FAQ items by category and by Corner Cases scope', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/faq']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Both Common FAQ and Corner Cases subsections render by default
    expect(screen.getByRole('heading', { name: /Основные частые вопросы/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Нестандартные ситуации и редкие кейсы/i })).toBeInTheDocument();

    // Filter by Corner Cases scope only
    await user.click(screen.getByRole('button', { name: /Редкие кейсы/i }));
    expect(screen.getByText(/Засчитывается ли статус PESEL UKR/i)).toBeInTheDocument();
    expect(screen.queryByText(/Можно ли ещё подать бумажное заявление/i)).not.toBeInTheDocument();

    // Switch back to All and filter by category
    await user.click(screen.getByRole('button', { name: /Все вопросы/i }));
    await user.click(screen.getByRole('button', { name: /^После децизии$/ }));
    expect(screen.getByText(/Карта выдаётся на 5 лет/i)).toBeInTheDocument();
    expect(screen.getByText(/правило 12 месяцев и 6 лет/i)).toBeInTheDocument();
    expect(screen.queryByText(/Можно ли ещё подать бумажное заявление/i)).not.toBeInTheDocument();
  });

  it('switches regional guidance on Urząd Voivodeship tabs and supports ?voivodeship= param', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/urzad?voivodeship=malopolskie']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Urząd Miasta Krakowa/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Нижнесилезское/i }));
    expect(screen.getByText(/Urząd Miejski Wrocławia/i)).toBeInTheDocument();
  });
});
