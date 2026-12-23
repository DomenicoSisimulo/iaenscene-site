import type { Metadata } from 'next';
import Image from 'next/image';
import DateFr from '@/components/DateFr';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { EVENEMENT } from '@/lib/evenement';
import RegisterForm from './RegisterForm';

export const metadata: Metadata = { title: 'Réserver' };

export default function Register() {
  return (
    <>
      <Navigation />
      <main className="page page-reserver">
        <Image
          src="/theatre/fauteuils.jpg"
          alt="Les rangées de fauteuils rouges du Théâtre de Paris."
          width={2460}
          height={900}
          quality={88}
          sizes="100vw"
          className="bandeau bandeau-fauteuils"
          priority
        />
        <header className="entete">
          <h1>Réserver ma place</h1>
          <p className="entete-date">
            {EVENEMENT.jour} <DateFr>{EVENEMENT.date}</DateFr>, {EVENEMENT.horaires}
            <br />
            {EVENEMENT.lieu}, {EVENEMENT.adresse}
          </p>
        </header>
        <div className="colonne colonne-suite">
          <RegisterForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
