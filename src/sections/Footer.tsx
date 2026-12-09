import { Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { siteData } from '../content/siteData';
import { scrollToId } from '../lib/clinic';

const quickLinks = [
  { label: 'About the clinic', id: 'about' },
  { label: 'Treatments', id: 'treatments' },
  { label: 'Doctor profile', id: 'doctor' },
  { label: 'Chambers', id: 'chambers' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Book a consultation', id: 'contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-band pb-28 pt-14 md:pb-10">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="display flex h-10 w-10 items-center justify-center rounded-md bg-accent text-[15px] font-semibold text-white"
              >
                {siteData.brand.monogram}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="display text-[19px] font-semibold text-ink">{siteData.brand.shortName}</span>
                <span className="meta text-[11px]">Homoeopathic Clinic</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-ink-muted">
              {siteData.brand.clinicName}. Consultations with {siteData.brand.doctorName},{' '}
              {siteData.brand.doctorTitle.toLowerCase()}, in Murshidabad, West Bengal.
            </p>
            <p className="nums mt-4 text-[13.5px] text-ink-muted">
              {siteData.credentials.registrationLabel} {siteData.brand.registrationNumber} ·{' '}
              {siteData.credentials.degrees.join(' · ')}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="meta">Navigate</h2>
            <ul className="mt-3 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToId(link.id);
                    }}
                    className="inline-flex min-h-[28px] items-center text-[14.5px] text-ink-muted transition-colors duration-150 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="meta">Chambers</h2>
            <ul className="mt-3 space-y-2">
              {siteData.chambers.map((chamber) => (
                <li key={chamber.title}>
                  <a
                    href={chamber.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[28px] items-center gap-2 text-[14.5px] text-ink-muted transition-colors duration-150 hover:text-accent"
                  >
                    <MapPin className="h-[15px] w-[15px] shrink-0 text-bronze" strokeWidth={1.6} aria-hidden="true" />
                    {chamber.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="meta">Contact</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href={`tel:${siteData.contact.primaryPhoneDigits}`}
                  className="nums inline-flex min-h-[28px] items-center gap-2 text-[14.5px] font-semibold text-ink transition-colors duration-150 hover:text-accent"
                >
                  <Phone className="h-[15px] w-[15px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                  {siteData.contact.primaryPhone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteData.contact.secondaryPhoneDigits}`}
                  className="nums inline-flex min-h-[28px] items-center gap-2 text-[14.5px] text-ink-muted transition-colors duration-150 hover:text-accent"
                >
                  <Phone className="h-[15px] w-[15px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                  {siteData.contact.secondaryPhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteData.contact.email}`}
                  className="inline-flex min-h-[28px] items-center gap-2 text-[14.5px] text-ink-muted transition-colors duration-150 hover:text-accent"
                >
                  <Mail className="h-[15px] w-[15px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                  {siteData.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteData.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[28px] items-center gap-2 text-[14.5px] text-ink-muted transition-colors duration-150 hover:text-accent"
                >
                  <Facebook className="h-[15px] w-[15px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                  Facebook page
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteData.brand.clinicName}. All rights reserved.</p>
          <p className="nums">
            {siteData.brand.doctorName} · {siteData.credentials.registrationLabel}{' '}
            {siteData.brand.registrationNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
