import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { CopyAnchorButton } from '../components/common/CopyAnchorButton';

describe('MosPage, StatsPage, GlossaryPage, UrzadPage (8 voivodeships), CopyAnchorButton & Mobile Drawer', () => {
  it('renders MosPage with steps tab, quick-ref 684x883 specs, dedicated 14-field subsection tab + search, sidebar sub-link, and deep-linking', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter initialEntries={['/mos?id=mos-field-organ-wydajacy']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Deep-link to a field auto-selects the Questionable Fields subsection tab and opens the field
    expect(screen.getByRole('tab', { name: /Спорные поля анкеты/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByText(/Poprzednie pobyty na terytorium RP/i)).toBeInTheDocument();
    expect(screen.getByText(/MINISTRY OF INTERNAL AFFAIRS/i)).toBeInTheDocument();
    expect(container.textContent).not.toContain('`');

    // Live search inside Questionable Fields subsection
    const fieldSearch = screen.getByLabelText(/Поиск по полям/i);
    await user.type(fieldSearch, 'ostatniego wjazdu');
    expect(screen.getByText(/Data ostatniego wjazdu na terytorium RP/i)).toBeInTheDocument();
    expect(screen.queryByText(/MINISTRY OF INTERNAL AFFAIRS/i)).not.toBeInTheDocument();
    await user.clear(fieldSearch);

    // Switch to Step-by-Step tab and check non-obvious 2026 cheat sheet (684x883 photo & status lifecycle)
    await user.click(screen.getByRole('tab', { name: /Пошаговая подача в MOS 2\.0/i }));
    expect(screen.getByText(/Вход в MOS 2\.0/i)).toBeInTheDocument();
    expect(screen.getAllByText(/684 × 883 px/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Przesłany \(UPO\)/i)).toBeInTheDocument();

    // Navigate back to Questionable Fields via in-page CTA button (not sidebar link)
    expect(screen.queryByRole('link', { name: /Спорные поля анкеты/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Открыть спорные поля/i }));
    expect(screen.getByRole('tab', { name: /Спорные поля анкеты/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByText(/Subkonto dziecka/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(
      screen.getByText(/Since mid-2026 \(Dz\.U\. 2026 poz\. 487\)/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('tab', { name: /Questionable Wniosek Fields/i }),
    ).toBeInTheDocument();
  });

  it('renders multi-stage 2025-2026 anonymized StatsPage, comparison table, all 4 stage tabs, voivodeship filter, and EN units', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/stats']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getAllByText(/78\s?739/).length).toBeGreaterThan(0);
    // Comparison table renders across all 10 voivodeships with data
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getAllByText(/Подкарпатское/i).length).toBeGreaterThan(0);

    // Switch across all 4 stage tabs: Case Number -> Biometrics -> Card -> Decision
    await user.click(screen.getByRole('tab', { name: /1\. Номер дела/i }));
    expect(screen.getAllByText(/90 дн\./i).length).toBeGreaterThan(0);

    await user.click(screen.getByRole('tab', { name: /2\. Отпечатки/i }));
    expect(screen.getAllByText(/206 дн\./i).length).toBeGreaterThan(0);

    await user.click(screen.getByRole('tab', { name: /4\. Получение карты/i }));
    expect(screen.getAllByText(/24\.5 дн\./i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/12\.7 мес\./i).length).toBeGreaterThan(0);

    await user.click(screen.getByRole('tab', { name: /3\. Децизия/i }));
    const select = screen.getByLabelText(/Фильтр по воеводству/i);
    await user.selectOptions(select, 'dolnoslaskie');
    expect(screen.getAllByText(/11\.9 мес\./i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/23 мес\./i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getAllByText(/11\.9 mo\./i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/мес\./i)).not.toBeInTheDocument();
    expect(screen.queryByText(/из 16 воеводств/i)).not.toBeInTheDocument();
  });

  it('renders all 8 voivodeships, quick-jump pills, police/SG/ABW checks, wgląd w akta, zrzeczenie, and updated Podlaskie wait range on UrzadPage', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/urzad']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Quick jump pills
    expect(screen.getByRole('button', { name: /Специфика 8 воеводств/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Жизненный цикл \(5 этапов\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /После децизии и карта/i })).toBeInTheDocument();

    // Enriched 2025-2026 lifecycle content & community notes
    expect(screen.getByText(/wywiad środowiskowy/i)).toBeInTheDocument();
    expect(screen.getByText(/Zrzeczenie się prawa do odwołania/i)).toBeInTheDocument();
    expect(screen.getAllByText(/wgląd w akta/i).length).toBeGreaterThan(0);

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(8);

    await user.click(screen.getByRole('tab', { name: /Лодзинское/i }));
    expect(screen.getByText(/Urząd Miasta Łodzi/i)).toBeInTheDocument();
    expect(screen.getByText(/команду из 12 инспекторов/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Подляское/i }));
    expect(screen.getByText(/Urząd Miejski w Białymstoku/i)).toBeInTheDocument();
    expect(screen.getByText(/10–18 мес\./i)).toBeInTheDocument();
  });

  it('renders GlossaryPage without phonetic transcriptions, filters templates by category & query, and deep-links to templates', async () => {
    const user = userEvent.setup();
    const { container, unmount } = render(
      <MemoryRouter initialEntries={['/glossary']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Phonetic transcriptions were removed as redundant
    expect(container.textContent).not.toContain('[везване]');
    expect(container.textContent).not.toContain('[понаглене]');
    expect(container.textContent).not.toContain('[децызья]');

    const searchInput = screen.getByLabelText(/Найти термин/i);
    await user.type(searchInput, 'zzznonexistent');
    expect(screen.getByText(/Термины по вашему запросу не найдены/i)).toBeInTheDocument();

    // Switch to Templates tab (17 templates)
    await user.click(screen.getByRole('tab', { name: /Шаблоны писем/i }));
    expect(screen.getByText(/Oświadczenie o podróżach/i)).toBeInTheDocument();

    // Filter by category: Delays & Case Control
    await user.click(screen.getByRole('button', { name: /Ускорение и контроль дела/i }));
    expect(screen.getByText(/Ponaglenie \(Art\. 37 KPA\)/i)).toBeInTheDocument();
    expect(screen.queryByText(/Oświadczenie o podróżach/i)).not.toBeInTheDocument();

    // Filter by keyword inside Templates tab -> empty state
    const tplSearchInput = screen.getByLabelText(/Найти шаблон/i);
    await user.type(tplSearchInput, 'zzznonexistenttpl');
    expect(screen.getByText(/Шаблоны по выбранному фильтру не найдены/i)).toBeInTheDocument();
    unmount();

    // Deep-link directly to Odwołanie skeleton template and verify usageNote warning
    render(
      <MemoryRouter initialEntries={['/glossary?tab=templates&id=tpl-odwolanie-skeleton']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { name: /Odwołanie od decyzji \(Art\. 127 KPA\)/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/na podstawie art\. 127 § 1/i)).toBeInTheDocument();
    expect(screen.getByText(/14-дневный срок/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Актуально на 2026-12-14/i).length).toBeGreaterThan(0);
  });

  it('CopyAnchorButton generates RFC-safe ?id= URL and reports real clipboard errors', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    const { unmount } = render(<CopyAnchorButton routePath="/faq" anchorId="b1-proof" />);
    await user.click(screen.getByRole('button', { name: /Скопировать ссылку/i }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('#/faq?id=b1-proof'));
    expect(screen.getByText(/Скопировано/i)).toBeInTheDocument();
    unmount();

    const { unmount: unmount2 } = render(
      <CopyAnchorButton routePath="/mos?tab=fields" anchorId="mos-field-ostatni-wjazd" />,
    );
    await user.click(screen.getByRole('button', { name: /Скопировать ссылку/i }));
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('#/mos?tab=fields&id=mos-field-ostatni-wjazd'),
    );
    unmount2();

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    const origExecCommand = document.execCommand;
    document.execCommand = undefined as unknown as typeof document.execCommand;

    render(<CopyAnchorButton routePath="/faq" anchorId="b1-proof" />);
    await user.click(screen.getByRole('button', { name: /Скопировать ссылку/i }));
    expect(screen.getByText(/Не удалось скопировать/i)).toBeInTheDocument();

    document.execCommand = origExecCommand;
  });

  it('opens and closes mobile drawer via menu button and Escape key', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const openBtn = screen.getByRole('button', { name: /Открыть меню/i });
    await user.click(openBtn);
    expect(screen.getByRole('dialog', { name: /Мобильная навигация/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
