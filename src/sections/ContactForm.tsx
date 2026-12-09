import { useEffect, useRef, useState } from 'react';
import { Facebook, Mail, MessageCircle, Phone } from 'lucide-react';
import { siteData } from '../content/siteData';
import { consultationTypes, useBooking } from '../context/booking-context';
import { whatsappUrl } from '../lib/clinic';

type Errors = { name?: string; phone?: string };

function normalisePhone(value: string): string {
  return value.replace(/[^\d]/g, '');
}

function validate(name: string, phone: string): Errors {
  const errors: Errors = {};

  if (name.trim().length < 2) {
    errors.name = 'Please enter the patient name.';
  }

  let digits = normalisePhone(phone);
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = 'Enter a 10-digit Indian mobile number.';
  }

  return errors;
}

export default function ContactForm() {
  const { chamber, setChamber, consultationType, setConsultationType, focusRequest } = useBooking();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [preparedLink, setPreparedLink] = useState<string | null>(null);
  const selectRef = useRef<HTMLSelectElement | null>(null);

  useEffect(() => {
    if (focusRequest === 0) return;
    selectRef.current?.focus({ preventScroll: true });
  }, [focusRequest]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(name, phone);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = nextErrors.name ? 'patient-name' : 'patient-phone';
      document.getElementById(firstField)?.focus();
      return;
    }

    const body = [
      'Hello Dr. MD Akhtaruzzaman, I would like to book a consultation.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Chamber: ${chamber}`,
      `Visit type: ${consultationType}`,
      message.trim() ? `Note: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const link = whatsappUrl(body);
    setPreparedLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setPreparedLink(null);
    setMessage('');
  };

  return (
    <section id="contact" className="bg-canvas py-20 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div>
          <p className="meta">Appointments</p>
          <h2 className="mt-3 max-w-md text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
            Book a consultation
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-muted">
            Fill in the details below and the form prepares a WhatsApp message to the clinic. You can also
            call either clinic line directly.
          </p>

          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            <a
              href={`tel:${siteData.contact.primaryPhoneDigits}`}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-[18px] w-[18px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[15px] font-medium text-ink">Primary line</span>
              </span>
              <span className="nums text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                {siteData.contact.primaryPhone}
              </span>
            </a>
            <a
              href={`tel:${siteData.contact.secondaryPhoneDigits}`}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-[18px] w-[18px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[15px] font-medium text-ink">Second line</span>
              </span>
              <span className="nums text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                {siteData.contact.secondaryPhone}
              </span>
            </a>
            <a
              href={`mailto:${siteData.contact.email}`}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-[18px] w-[18px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[15px] font-medium text-ink">Email</span>
              </span>
              <span className="text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                {siteData.contact.email}
              </span>
            </a>
            <a
              href={siteData.contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="flex items-center gap-3">
                <Facebook className="h-[18px] w-[18px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[15px] font-medium text-ink">Facebook</span>
              </span>
              <span className="text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                Clinic page
              </span>
            </a>
          </div>

          <div className="mt-8">
            <p className="meta">Chamber locations</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {siteData.chambers.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-md border border-hairline-strong px-3.5 text-[13.5px] font-medium text-ink-muted transition-colors duration-150 hover:border-ink-muted hover:text-ink"
                  >
                    {item.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          {preparedLink ? (
            <div role="status" aria-live="polite">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent-tint text-accent">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[24px] font-semibold leading-tight text-ink">Your request is ready</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                WhatsApp should have opened in a new tab with your details filled in. Press send there to
                reach the clinic. If the tab was blocked, use the button below.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                <a
                  href={preparedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                  Open WhatsApp Manually
                </a>
                <a href={`tel:${siteData.contact.primaryPhoneDigits}`} className="btn btn-secondary nums">
                  <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                  Call {siteData.contact.primaryPhone}
                </a>
                <a href={`tel:${siteData.contact.secondaryPhoneDigits}`} className="btn btn-secondary nums">
                  <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                  Call {siteData.contact.secondaryPhone}
                </a>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="mt-4 inline-flex min-h-[44px] items-center text-[14px] font-semibold text-accent underline decoration-hairline-strong underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
              >
                Prepare another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="text-[22px] font-semibold leading-tight text-ink">Patient details</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                All fields except the note are needed to prepare the message.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="patient-name" className="mb-1.5 block text-[13.5px] font-semibold text-ink">
                    Patient name
                  </label>
                  <input
                    id="patient-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'patient-name-error' : undefined}
                    className={`field ${errors.name ? 'field-invalid' : ''}`}
                    placeholder="Full name"
                  />
                  {errors.name && (
                    <p id="patient-name-error" className="mt-1.5 text-[13px] font-medium text-danger">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="patient-phone" className="mb-1.5 block text-[13.5px] font-semibold text-ink">
                    Mobile number
                  </label>
                  <input
                    id="patient-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'patient-phone-error' : undefined}
                    className={`field nums ${errors.phone ? 'field-invalid' : ''}`}
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && (
                    <p id="patient-phone-error" className="mt-1.5 text-[13px] font-medium text-danger">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="chamber" className="mb-1.5 block text-[13.5px] font-semibold text-ink">
                      Chamber
                    </label>
                    <select
                      id="chamber"
                      name="chamber"
                      ref={selectRef}
                      value={chamber}
                      onChange={(event) => setChamber(event.target.value)}
                      className="field"
                    >
                      {siteData.chambers.map((item) => (
                        <option key={item.title} value={item.address}>
                          {item.address}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="visit-type" className="mb-1.5 block text-[13.5px] font-semibold text-ink">
                      Visit type
                    </label>
                    <select
                      id="visit-type"
                      name="visitType"
                      value={consultationType}
                      onChange={(event) =>
                        setConsultationType(event.target.value as (typeof consultationTypes)[number])
                      }
                      className="field"
                    >
                      {consultationTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="patient-note" className="mb-1.5 block text-[13.5px] font-semibold text-ink">
                    Note for the doctor <span className="font-normal text-ink-muted">(optional)</span>
                  </label>
                  <textarea
                    id="patient-note"
                    name="note"
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="field resize-y"
                    placeholder="Main complaint, how long it has been present, or a preferred visiting day."
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary mt-6 w-full">
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                Prepare WhatsApp request
              </button>

              <p className="mt-3 text-center text-[12.5px] leading-relaxed text-ink-muted">
                Nothing is stored on this website. The message opens in your own WhatsApp.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
