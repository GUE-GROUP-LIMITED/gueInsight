import { describe, expect, it, vi } from 'vitest';
import { cleanup, render, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import Landing from './Landing';

vi.mock('gsap', () => ({
  default: {
    registerPlugin: vi.fn(),
    context: vi.fn(() => ({ revert: vi.fn() })),
  },
}));
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }));
vi.mock('../components/PublicHeader', () => ({ default: () => null }));
vi.mock('../components/TrialModal', () => ({ default: () => null }));
vi.mock('../services/api', () => ({
  api: { defaults: {}, get: vi.fn().mockRejectedValue(new Error('Unavailable')) },
}));

describe('landing vCISO preview', () => {
  it('identifies static guidance as an example from the team, including when the feed fails', async () => {
    const { container } = render(<MemoryRouter><Landing /></MemoryRouter>);
    const card = container.querySelector('.lp__vciso-card');

    expect(within(card).getByText('EXAMPLE')).toBeInTheDocument();
    expect(within(card).getByText('Gue Cyber vCISO Team')).toBeInTheDocument();
    expect(within(card).queryByText('LIVE')).not.toBeInTheDocument();
    expect(within(card).queryByText(/CVE-2025-4421/)).not.toBeInTheDocument();
    await waitFor(() => expect(container).not.toHaveTextContent('Gabriel Aloho'));
  });

  it('presents the service as worldwide and the company as registered in Ireland', () => {
    cleanup();
    const { container } = render(<MemoryRouter><Landing /></MemoryRouter>);

    expect(container.querySelector('.lp__utility')).toHaveTextContent('Registered in Ireland');
    expect(container.querySelector('.lp__utility')).toHaveTextContent('Serving clients worldwide');
    expect(container.querySelector('.lp__lead')).toHaveTextContent('organisations worldwide');
    expect(container.querySelector('.lp__utility')).not.toHaveTextContent('Belgian Enterprise');
  });
});
