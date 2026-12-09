import { MessageCircle, Phone } from 'lucide-react';
import { siteData } from '../content/siteData';
import { defaultBookingMessage, whatsappUrl } from '../lib/clinic';

export default function ConsultationFlow() {
  return (
    <section id="process" className="border-y border-hairline bg-band py-20 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="meta">How a consultation works</p>
          <h2 className="mt-3 max-w-sm text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
            Three steps, repeated for as long as the case needs
          </h2>
          <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-ink-muted">
            Nothing about the sequence is rushed. Most patients are seen for a first consultation, then
            reviewed at the interval the doctor suggests.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(defaultBookingMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              Book a first consultation
            </a>
            <a href={`tel:${siteData.contact.primaryPhoneDigits}`} className="btn btn-secondary nums">
              <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
              {siteData.contact.primaryPhone}
            </a>
          </div>
        </div>

        <ol className="flex flex-col">
          {siteData.flow.map((item, index) => (
            <li
              key={item.step}
              className={`grid gap-4 py-7 sm:grid-cols-[56px_1fr] sm:gap-6 ${
                index === 0 ? 'pt-0' : 'border-t border-hairline'
              }`}
            >
              <span className="display nums text-[30px] font-semibold leading-none text-accent">
                {item.step}
              </span>
              <div>
                <h3 className="text-[20px] font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
