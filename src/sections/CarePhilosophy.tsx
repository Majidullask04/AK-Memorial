import { ClipboardList, Repeat, Stethoscope, Pill } from 'lucide-react';
import { siteData } from '../content/siteData';

const icons = [ClipboardList, Pill, Repeat, Stethoscope];

export default function CarePhilosophy() {
  return (
    <section id="about" className="border-y border-hairline bg-band py-20 lg:py-24">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="meta">Clinical standards</p>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
            How a case is handled here
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-ink-muted">
            Four standards shape every consultation at AK Memorial, from the first long conversation to the
            review visits that follow it.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {siteData.standards.map((standard, index) => {
            const Icon = icons[index];
            return (
              <li key={standard.title} className="flex gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface text-accent">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[19px] font-semibold leading-snug text-ink">{standard.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{standard.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
