import { MapPin, Navigation, Phone } from 'lucide-react';
import { siteData } from '../content/siteData';
import { useBooking } from '../context/booking-context';

const galleryImages = siteData.gallery;

export default function ClinicChambers() {
  const { bookForChamber } = useBooking();

  return (
    <section id="chambers" className="bg-canvas py-20 lg:py-24">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="meta">Inside the clinic</p>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
            The chambers, and what to expect when you arrive
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
            Three chambers serve Murshidabad. Every one has a consultation room and a dispensary, so the
            prescription is dispensed in the same visit.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {galleryImages.map((image, index) => (
            <figure
              key={image.title}
              className={`card flex flex-col overflow-hidden p-2 ${
                index === 0 ? 'sm:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <div
                className={`overflow-hidden rounded-md bg-band ${
                  index === 0
                    ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[300px] lg:flex-1'
                    : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={image.image}
                  alt={image.description}
                  width={960}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-3 px-2 pb-1 pt-3">
                <span className="text-[13.5px] font-semibold text-ink">{image.title}</span>
                <span className="hidden text-right text-[12px] leading-snug text-ink-muted sm:block">
                  {image.description}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-3 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="meta">Chambers</p>
              <h3 className="mt-2 text-[26px] font-semibold leading-tight text-ink sm:text-[30px]">
                Rejinagar, Beldanga and Amtala
              </h3>
            </div>
            <a
              href={`tel:${siteData.contact.primaryPhoneDigits}`}
              className="nums inline-flex items-center gap-2 text-[14.5px] font-semibold text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Confirm a visit: {siteData.contact.primaryPhone}
            </a>
          </div>

          <ul className="grid gap-5 pt-8 md:grid-cols-3">
            {siteData.chambers.map((chamber) => (
              <li key={chamber.title} className="card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="display text-[24px] font-semibold leading-tight text-ink">{chamber.name}</h4>
                  <MapPin className="mt-1 h-[18px] w-[18px] shrink-0 text-bronze" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="mt-1 text-[13.5px] font-medium text-ink-muted">{chamber.district}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{chamber.note}</p>

                <div className="mt-6 flex flex-col gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => bookForChamber(chamber.address)}
                    className="btn btn-primary w-full"
                  >
                    Book for this Chamber
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={chamber.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary !px-3 text-[13.5px]"
                    >
                      <Navigation className="h-4 w-4 text-accent" aria-hidden="true" />
                      Directions
                    </a>
                    <a
                      href={`tel:${siteData.contact.primaryPhoneDigits}`}
                      className="btn btn-secondary nums !px-3 text-[13.5px]"
                    >
                      <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                      Call
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
