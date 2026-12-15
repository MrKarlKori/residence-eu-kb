import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App, { AppRoutes } from '../App';

function renderAt(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('App navigation, HashRouter deep-links, and i18n', () => {
  it('renders Home page in Russian by default and navigates across all sections', async () => {
    const user = userEvent.setup();
    renderAt('/');

    expect(
      screen.getByRole('heading', { name: /Получение карты долгосрочного резидента ЕС в Польше/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('База знаний')).toBeInTheDocument();
    expect(screen.queryByText(/rezydent-kb/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/В планах/i)).not.toBeInTheDocument();

    const sidebar = screen.getByRole('navigation', { name: /Основная навигация/i });

    await user.click(within(sidebar).getByRole('link', { name: /Критерии и законы/i }));
    expect(
      screen.getByRole('heading', { level: 1, name: /Критерии и законы/i }),
    ).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /Подготовка/i }));
    expect(screen.getByRole('heading', { name: /Подготовка к подаче/i })).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /Подача в MOS/i }));
    expect(
      screen.getByRole('heading', { name: /Подача заявления через MOS/i }),
    ).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /Уженд/i }));
    expect(
      screen.getByRole('heading', { name: /Общение с ужендом и этап после децизии/i }),
    ).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /FAQ/i }));
    expect(screen.getByRole('heading', { level: 1, name: /Частые вопросы/i })).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /Статистика/i }));
    expect(
      screen.getByRole('heading', { name: /Статистика и сроки рассмотрения/i }),
    ).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /Словарь и шаблоны/i }));
    expect(
      screen.getByRole('heading', { name: /Словарь терминов и шаблоны писем/i }),
    ).toBeInTheDocument();

    await user.click(within(sidebar).getByRole('link', { name: /О проекте/i }));
    expect(
      screen.getByRole('heading', { level: 1, name: /О проекте и источниках/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Чат сообщества «Карта резидента ЕС \(Польша\)»/i }),
    ).toHaveAttribute('href', 'https://t.me/kartarezydenta');
    expect(screen.getByRole('link', { name: /PUE ZUS/i })).toHaveAttribute(
      'href',
      'https://www.zus.pl/pue',
    );
    // Footer also links directly to /about
    expect(screen.getByRole('link', { name: /О проекте и источниках/i })).toHaveAttribute(
      'href',
      '/about',
    );
  });

  it('switches UI and content language between RU and EN without fallback banner or leaked Russian strings and syncs <html lang> and title', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await user.click(screen.getByRole('button', { name: 'EN' }));

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('Knowledge Base: EU Long-Term Resident Permit in Poland');
    expect(screen.getByRole('heading', { name: /EU Long-Term Resident Permit/i })).toBeInTheDocument();
    expect(screen.getByText(/Eligibility & Laws/i)).toBeInTheDocument();
    expect(screen.queryByText(/^Перейти$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/UI shell switched to English/i)).not.toBeInTheDocument();

    const sidebar = screen.getByRole('navigation', { name: /Main navigation/i });
    await user.click(within(sidebar).getByRole('link', { name: /Criteria & Laws/i }));

    expect(
      screen.getByRole('heading', { level: 1, name: /Criteria & Laws/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/UI shell switched to English/i)).not.toBeInTheDocument();
    // Full English content rendered without Russian fallback
    expect(screen.getByText(/You must meet all 5 requirements simultaneously/i)).toBeInTheDocument();
    expect(screen.queryByText(/Нужно одновременно выполнить все 5 критериев/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'RU' }));
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toContain('База знаний: Карта резидента ЕС в Польше');
  });

  it('supports real HashRouter deep-link query params and catch-all redirect', () => {
    window.location.hash = '#/faq?id=b1-proof';
    const { unmount } = render(<App />);

    expect(
      screen.getByText(/Надёжнее всего принимаются государственный сертификат B1/i),
    ).toBeInTheDocument();
    unmount();

    // Unknown route falls back to HomePage
    window.location.hash = '#/non-existent-route';
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Получение карты долгосрочного резидента ЕС в Польше/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('База знаний')).toBeInTheDocument();
    expect(screen.queryByText(/rezydent-kb/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/В планах/i)).not.toBeInTheDocument();
  });
});
