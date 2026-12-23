import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import Newsletter from '@/components/Newsletter';
import { EVENEMENT } from '@/lib/evenement';
import ContactForm from './ContactForm';

export const metadata: Metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <>
      <Navigation />
      <main className="page">
        <header className="entete">
          <h1>Nous écrire</h1>
          <p>Une question, une envie de rejoindre l&rsquo;équipe, une demande de presse&nbsp;: tout arrive au même endroit.</p>
          <p className="entete-email">
            <a href={`mailto:${EVENEMENT.email}`}>{EVENEMENT.email}</a>
          </p>
        </header>
        <div className="colonne colonne-suite">
          <ContactForm />
        </div>
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
