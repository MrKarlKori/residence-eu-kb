import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

describe('LawsPage (Критерии и законы): criteria bullet list, Polish-original toggle, statutory links & privacy', () => {
  it('renders top 7-point criteria bullet list, shows original Polish text by default, toggles to Russian, links to specific articles, and has ZERO Telegram links', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter initialEntries={['/laws']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Renamed title and top criteria bullet list (7 items)
    expect(screen.getByRole('heading', { level: 1, name: /Критерии и законы/i })).toBeInTheDocument();
    const criteriaSection = container.querySelector('#laws-criteria');
    expect(criteriaSection).not.toBeNull();
    const criteriaBullets = within(criteriaSection as HTMLElement).getAllByRole('listitem');
    expect(criteriaBullets).toHaveLength(7);
    expect(
      within(criteriaSection as HTMLElement).getByText(/5 лет легального и непрерывного пребывания/i),
    ).toBeInTheDocument();

    // Original Polish text shown by default
    expect(
      screen.getByText(/Zezwolenia na pobyt rezydenta długoterminowego UE udziela się/i),
    ).toBeInTheDocument();

    // Toggle first law card to Russian translation
    const ruButtons = screen.getAllByRole('button', { name: 'Перевод (RU)' });
    await user.click(ruButtons[0]);
    expect(
      screen.getByText(/Разрешение выдаётся бессрочно по заявлению иностранца/i),
    ).toBeInTheDocument();

    // Toggle all laws to Russian and back to Polish
    await user.click(screen.getByRole('button', { name: /Все законы: Перевод \(RU\)/i }));
    expect(
      screen.queryByText(/Zezwolenia na pobyt rezydenta długoterminowego UE udziela się/i),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Все законы: Оригинал \(PL\)/i }));
    expect(
      screen.getByText(/Zezwolenia na pobyt rezydenta długoterminowego UE udziela się/i),
    ).toBeInTheDocument();

    // Specific law links (e.g. SIP LEX Art. 211)
    const art211Link = screen.getByRole('link', { name: /SIP LEX — Art\. 211/i });
    expect(art211Link).toHaveAttribute(
      'href',
      'https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/cudzoziemcy-18053962/art-211',
    );

    // Zero Telegram links
    const allLinks = Array.from(container.querySelectorAll('a'));
    expect(allLinks.filter((a) => a.href.includes('t.me'))).toHaveLength(0);
  });
});
