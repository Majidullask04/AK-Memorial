import { MobilePatientBar } from './components/MobilePatientBar';
import { Reveal } from './components/Reveal';
import { BookingProvider } from './context/BookingProvider';
import CarePhilosophy from './sections/CarePhilosophy';
import ClinicChambers from './sections/ClinicChambers';
import ConsultationFlow from './sections/ConsultationFlow';
import ContactForm from './sections/ContactForm';
import DoctorProfile from './sections/DoctorProfile';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Navigation from './sections/Navigation';
import Services from './sections/Services';

function App() {
  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Reveal>
          <DoctorProfile />
        </Reveal>
        <Reveal>
          <CarePhilosophy />
        </Reveal>
        <Reveal>
          <Services />
        </Reveal>
        <Reveal>
          <ConsultationFlow />
        </Reveal>
        <Reveal>
          <ClinicChambers />
        </Reveal>
        <Reveal>
          <FAQ />
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </main>

      <Footer />
      <MobilePatientBar />
    </BookingProvider>
  );
}

export default App;
