import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import HomeContent from './HomeContent';

vi.mock('@/app/actions/newsletter', () => ({ subscribeNewsletter: vi.fn() }));
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

describe('Accueil', () => {
  it('annonce le thème, la date, les horaires et le lieu', () => {
    const { container } = render(<HomeContent settings={{}} speakers={[]} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('What Connects Us');
    expect(container).toHaveTextContent(/Lundi 1er mars 2027, de 19\s?h à 22\s?h/);
    expect(container).not.toHaveTextContent(/22 février/);
  });

  it('garde une loge fermée par talk, dont une double, tant qu’aucun conférencier n’est publié', () => {
    const { container } = render(<HomeContent settings={{}} speakers={[]} />);
    expect(container.querySelectorAll('.loge-close')).toHaveLength(8);
    expect(container.querySelectorAll('.loge-duo')).toHaveLength(1);
    expect(screen.queryByRole('link', { name: 'Tous les conférenciers' })).toBeNull();
  });

  it('mène à la réservation', () => {
    render(<HomeContent settings={{}} speakers={[]} />);
    for (const lien of screen.getAllByRole('link', { name: 'Réserver ma place' })) {
      expect(lien).toHaveAttribute('href', '/register');
    }
  });
});
