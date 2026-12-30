import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { useAppStore } from './store/useAppStore';

function renderWithRoute(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <App />
    </MemoryRouter>,
  );
}

describe('WorkSync App Shell & Routing', () => {
  beforeEach(() => {
    useAppStore.setState({
      sidebarCollapsed: false,
      mobileNavOpen: false,
      presenceStatus: 'available',
    });
  });

  it('renders the Overview route by default', () => {
    renderWithRoute('/');
    expect(screen.getByRole('heading', { name: 'Workspace Overview' })).toBeInTheDocument();
    expect(screen.getByText('2D Virtual Office')).toBeInTheDocument();
  });

  it('switches cleanly between primary workspace routes', () => {
    renderWithRoute('/');

    fireEvent.click(screen.getByRole('link', { name: 'Virtual Office' }));
    expect(screen.getByRole('heading', { name: 'Virtual Office' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Projects & Tasks' }));
    expect(screen.getByRole('heading', { name: 'Projects & Tasks' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'AI Assistant' }));
    expect(screen.getByRole('heading', { name: 'AI Project Assistant' })).toBeInTheDocument();
  });

  it('renders 404 NotFoundPage for unknown routes', () => {
    renderWithRoute('/does-not-exist');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to Overview/i })).toBeInTheDocument();
  });

  it('updates Zustand presence status and sidebar collapse state', () => {
    renderWithRoute('/');

    const select = screen.getByLabelText('Workspace presence status') as HTMLSelectElement;
    fireEvent.change(select, { target: { value: 'focus' } });
    expect(useAppStore.getState().presenceStatus).toBe('focus');
    expect(screen.getByText('Status: focus')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(useAppStore.getState().sidebarCollapsed).toBe(true);
  });
});
