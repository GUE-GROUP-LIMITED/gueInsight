import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';

describe('company footer', () => {
  it('shows the Irish company registration and address with the Belgian contact separately', () => {
    render(<MemoryRouter><Footer /></MemoryRouter>);

    expect(screen.getByText(/GUE CYBER LIMITED.*Registered in Ireland.*IE829375/)).toBeInTheDocument();
    expect(screen.getByText(/1 McElwain Terrace, Newbridge, Co\. Kildare, W12 C434, Ireland/)).toBeInTheDocument();
    expect(screen.getByText(/Belgian contact: Doorniksesteenweg 3 bus B101/)).toBeInTheDocument();
    expect(screen.getByText(/Serving clients worldwide/)).toBeInTheDocument();
    expect(screen.queryByText(/1037\.163\.392|Made in Belgium/)).not.toBeInTheDocument();
  });
});
