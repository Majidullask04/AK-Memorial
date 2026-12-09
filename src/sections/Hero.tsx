import { MessageCircle, Phone } from 'lucide-react';
import { siteData } from '../content/siteData';
import { defaultBookingMessage, whatsappUrl } from '../lib/clinic';

export default function Hero() {
  return (
    <section id="top" className="border-b border-hairline bg-canvas">
      <div className="shell grid items-center gap-12 pb-14 pt-28 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:pb-20 lg:pt-32">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-medium text-ink-muted">
            {siteData.credentials.degrees.map((degree, index) => (
              <span key={degree} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden="true" className="h-3 w-px bg-hairline-strong" />}
                {degree}
              </span>
            ))}
            <span aria-hidden="true" className="h-3 w-px bg-hairline-strong" />
            <span className="nums">
              {siteData.credentials.registrationLabel} {siteData.brand.registrationNumber}
            </span>
          </div>

          <h1 className="mt-6 text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[46px] lg:text-[52px]">
            {siteData.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-muted">{siteData.hero.intro}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(defaultBookingMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              Book on WhatsApp
            </a>
            <a href={`tel:${siteData.contact.primaryPhoneDigits}`} className="btn btn-secondary nums">
              <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
              Call {siteData.contact.primaryPhone}
            </a>
          </div>

          <ul className="mt-10 grid gap-y-3 border-t border-hairline pt-6 sm:grid-cols-3 sm:divide-x sm:divide-hairline">
            {siteData.trustStrip.map((item, index) => (
              <li
                key={item.label}
                className={`flex items-baseline gap-2 text-[13.5px] font-medium leading-snug text-ink sm:px-4 ${
                  index === 0 ? 'sm:pl-0' : ''
                }`}
              >
                <span aria-hidden="true" className="mt-[7px] h-px w-2.5 shrink-0 bg-accent" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <figure className="card overflow-hidden p-2 lg:justify-self-end lg:w-full lg:max-w-[440px]">
          <div className="aspect-[4/5] overflow-hidden rounded-md bg-band">
            <img
              src="/images/doctor_akhtar.jpg"
              alt={`${siteData.brand.doctorName}, ${siteData.brand.doctorTitle}`}
              width={880}
              height={1100}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <figcaption className="flex items-end justify-between gap-4 px-3 pb-2 pt-4">
            <div>
              <p className="display text-[22px] font-semibold leading-tight text-ink">
                {siteData.brand.doctorName}
              </p>
              <p className="mt-1 text-[13.5px] text-ink-muted">{siteData.brand.doctorTitle}</p>
            </div>
            <p className="nums shrink-0 text-right text-[12.5px] leading-tight text-ink-muted">
              Reg. No.
              <br />
              <span className="font-semibold text-ink">{siteData.brand.registrationNumber}</span>
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
