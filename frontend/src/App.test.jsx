import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import { AppShell } from './App';
import { AuthContext } from './context/AuthContext';
import { I18nProvider } from './i18n/index';

vi.mock('./pages/Support', () => ({ default: () => <div>Support content</div> }));
vi.mock('./pages/AnalysisResults', () => ({ default: () => <div>Analysis content</div> }));
vi.mock('./pages/Payment', () => ({ default: () => <div>Payment content</div> }));
vi.mock('./pages/Landing', () => ({ default: () => <div>Landing content</div> }));
vi.mock('gsap', () => ({ default: { registerPlugin: vi.fn() } }));
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }));

function renderRoute(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <I18nProvider defaultLang="en">
        <AuthContext.Provider value={{ user: { first_name: 'Test', role: 'user' }, loading: false, logout: vi.fn() }}>
          <AppShell />
        </AuthContext.Provider>
      </I18nProvider>
    </MemoryRouter>
  );
}

describe('application navigation', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('shows a themed 404 with one public navigation and recovery links', () => {
    renderRoute('/belguim');

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).not.toBeInTheDocument();
    expect(screen.getByText('404 · Page not found')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Open dashboard' })).toHaveAttribute('href', '/dashboard');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it.each([
    ['/support', 'Support content'],
    ['/analysis/1', 'Analysis content'],
    ['/payment', 'Payment content'],
  ])('preserves the existing navigation on %s', (path, content) => {
    renderRoute(path);

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByText(content)).toBeInTheDocument();
  });
});
