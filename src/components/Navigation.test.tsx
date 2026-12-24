import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Navigation from './Navigation';

vi.mock('next/navigation', () => ({ usePathname: () => '/programme' }));

describe('Navigation', () => {
  it('mène à toutes les pages et signale la page ouverte', () => {
    render(<Navigation />);
    const menu = screen.getByRole('navigation', { name: 'Menu principal' });
    const liens = [...menu.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(liens).toEqual(['/', '/about', '/speakers', '/programme', '/team', '/faq', '/contact']);
    expect(menu.querySelector('[aria-current="page"]')).toHaveTextContent('Programme');
  });

  it('ouvre et ferme le menu du téléphone', () => {
    render(<Navigation />);
    const bouton = screen.getByRole('button', { name: 'Menu' });
    fireEvent.click(bouton);
    expect(bouton).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(bouton).toHaveAttribute('aria-expanded', 'false');
  });
});
