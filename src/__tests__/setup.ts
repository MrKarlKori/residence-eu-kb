import '@testing-library/jest-dom';
import { beforeEach, vi } from 'vitest';
import i18n from '../i18n';

Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
  configurable: true,
  value: vi.fn(),
});

Object.defineProperty(window, 'scrollTo', {
  configurable: true,
  value: vi.fn(),
});

beforeEach(async () => {
  window.localStorage.clear();
  window.location.hash = '';
  await i18n.changeLanguage('ru');
});
