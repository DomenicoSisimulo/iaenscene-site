import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Pied de page', () => {
  it('porte la phrase de licence TED et la formule d’indépendance', () => {
    render(<Footer />);
    expect(screen.getByText(/This independent TEDx event is operated under license from TED/)).toBeInTheDocument();
    expect(screen.getByText(/organisé de manière indépendante par des élèves/)).toBeInTheDocument();
  });

  it('mène aux mentions légales et à la confidentialité', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Mentions légales' })).toHaveAttribute('href', '/legal');
    expect(screen.getByRole('link', { name: 'Confidentialité' })).toHaveAttribute('href', '/privacy');
  });
});
