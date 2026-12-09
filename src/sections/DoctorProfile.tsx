import { siteData } from '../content/siteData';

export default function DoctorProfile() {
  return (
    <section id="doctor" className="bg-canvas py-20 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <figure className="card overflow-hidden p-2 lg:sticky lg:top-24">
            <div className="aspect-[4/3] overflow-hidden rounded-md bg-band">
              <img
                src="/images/clinic_room.jpg"
                alt="Consultation room at AK Memorial Homoeopathic Clinic"
                width={960}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-3 pb-1 pt-3 text-[12.5px] leading-relaxed text-ink-muted">
              Consultation room, {siteData.brand.clinicName}, Murshidabad.
            </figcaption>
          </figure>
        </div>

        <div className="order-1 lg:order-2">
          <p className="meta">About the doctor</p>
          <h2 className="mt-3 max-w-2xl text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
            {siteData.doctor.heading}
          </h2>

          <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-ink-muted">
            {siteData.doctor.biography.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-9 divide-y divide-hairline border-y border-hairline">
            {siteData.doctor.ledger.map((entry) => (
              <div key={entry.label} className="grid gap-1 py-3.5 sm:grid-cols-[168px_1fr] sm:gap-6">
                <dt className="text-[13.5px] font-semibold text-ink">{entry.label}</dt>
                <dd className="nums text-[14px] text-ink-muted">{entry.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-[14.5px] leading-relaxed text-ink-muted">
            Appointments at every chamber are taken on{' '}
            <a
              href={`tel:${siteData.contact.primaryPhoneDigits}`}
              className="nums font-semibold text-accent underline decoration-hairline-strong underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
            >
              {siteData.contact.primaryPhone}
            </a>{' '}
            or{' '}
            <a
              href={`tel:${siteData.contact.secondaryPhoneDigits}`}
              className="nums font-semibold text-accent underline decoration-hairline-strong underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
            >
              {siteData.contact.secondaryPhone}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
