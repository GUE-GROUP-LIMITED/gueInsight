import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { I18nProvider } from '../i18n/index';
import Signup from './Signup';

describe('international signup', () => {
  it('asks the user for their country instead of defaulting to Belgium', () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const { container } = render(
      <MemoryRouter>
        <I18nProvider defaultLang="en">
          <AuthContext.Provider value={{ setUser: vi.fn() }}>
            <Signup />
          </AuthContext.Provider>
        </I18nProvider>
      </MemoryRouter>
    );

    for (const [id, value] of [
      ['signup-first-name', 'Test'],
      ['signup-last-name', 'User'],
      ['signup-email', 'test@example.com'],
      ['signup-phone', '+15550109999'],
      ['signup-password', 'password123'],
    ]) {
      fireEvent.change(container.querySelector(`#${id}`), { target: { value } });
    }
    fireEvent.submit(container.querySelector('form'));
    fireEvent.change(container.querySelector('#signup-company'), { target: { value: 'Example' } });
    fireEvent.change(container.querySelector('#signup-job-title'), { target: { value: 'Analyst' } });
    fireEvent.submit(container.querySelector('form'));

    const country = screen.getByLabelText(/country of residence/i);
    expect(country).toBeRequired();
    expect(country).toHaveValue('');
    fireEvent.change(country, { target: { value: 'Ireland' } });
    expect(country).toHaveValue('Ireland');
    vi.restoreAllMocks();
  });
});
