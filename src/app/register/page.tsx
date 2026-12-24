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
      <main className="page">
        <div className="partage">
          <header>
            <h1>Réserver ma place</h1>
            <p className="chapo">
              {EVENEMENT.jour} <DateFr>{EVENEMENT.date}</DateFr>, {EVENEMENT.horaires}
            </p>
            <p>
              {EVENEMENT.lieu}, {EVENEMENT.adresse}
            </p>
            <figure className="arche">
              <Image
                src="/theatre/fauteuils.jpg"
                alt="Les rangées de fauteuils rouges du Théâtre de Paris."
                width={2460}
                height={900}
                quality={88}
                sizes="(max-width: 62rem) 200vw, 60rem"
                priority
              />
            </figure>
          </header>
          <RegisterForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
