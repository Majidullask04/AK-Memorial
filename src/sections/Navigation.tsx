import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { siteData } from '../content/siteData';
import { scrollToId } from '../lib/clinic';

const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Treatments', href: 'treatments' },
  { label: 'Doctor', href: 'doctor' },
  { label: 'Chambers', href: 'chambers' },
  { label: 'FAQ', href: 'faq' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const go = (id: string) => {
    setIsOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          isScrolled ? 'border-hairline bg-canvas/95 backdrop-blur-sm' : 'border-transparent bg-canvas'
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              go('top');
            }}
            className="flex items-center gap-3"
            aria-label={`${siteData.brand.clinicName}, back to top`}
          >
            <span
              aria-hidden="true"
              className="display flex h-10 w-10 items-center justify-center rounded-md bg-accent text-[15px] font-semibold text-white"
            >
              {siteData.brand.monogram}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="display text-[19px] font-semibold text-ink">{siteData.brand.shortName}</span>
              <span className="meta text-[11px] leading-tight">Homoeopathic Clinic, Murshidabad</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`#${link.href}`}
                onClick={(event) => {
                  event.preventDefault();
                  go(link.href);
                }}
                className="text-[15px] font-medium text-ink-muted transition-colors duration-150 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex lg:gap-5">
            <a
              href={`tel:${siteData.contact.primaryPhoneDigits}`}
              className="nums hidden items-center gap-2 text-[15px] font-semibold text-ink transition-colors duration-150 hover:text-accent xl:flex"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              {siteData.contact.primaryPhone}
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                go('contact');
              }}
              className="btn btn-primary"
            >
              Book Consultation
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-hairline-strong text-ink transition-colors duration-150 hover:bg-band lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Slide-over drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[60] lg:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-ink/35 transition-opacity duration-200 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinic menu"
          className={`absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-canvas shadow-raised transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <div>
              <p className="display text-xl font-semibold text-ink">{siteData.brand.shortName}</p>
              <p className="meta text-[11px]">Homoeopathic Clinic</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-hairline-strong text-ink transition-colors duration-150 hover:bg-band"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`#${link.href}`}
                onClick={(event) => {
                  event.preventDefault();
                  go(link.href);
                }}
                className="flex min-h-[48px] items-center rounded-md px-3 text-[17px] font-medium text-ink transition-colors duration-150 hover:bg-band"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-2 border-t border-hairline px-4 py-4">
            <a
              href={`tel:${siteData.contact.primaryPhoneDigits}`}
              className="btn btn-secondary nums w-full"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              {siteData.contact.primaryPhone}
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                go('contact');
              }}
              className="btn btn-primary w-full"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
