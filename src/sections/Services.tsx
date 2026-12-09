import {
  Activity,
  ClipboardList,
  Leaf,
  RefreshCcw,
  ThermometerSun,
  Users,
} from 'lucide-react';
import { siteData } from '../content/siteData';

const iconMap = {
  clipboard: ClipboardList,
  activity: Activity,
  thermometer: ThermometerSun,
  users: Users,
  refresh: RefreshCcw,
  leaf: Leaf,
} as const;

export default function Services() {
  return (
    <section id="treatments" className="bg-canvas py-20 lg:py-24">
      <div className="shell">
        <div className="flex flex-col gap-5 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="meta">Areas of care</p>
            <h2 className="mt-3 text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
              Consultation, treatment and review
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-muted">
            Whether a complaint is recent or has been present for years, the first step is the same: an
            unhurried consultation that records the whole case.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <li
                key={service.title}
                className="card flex h-full flex-col p-6 transition-colors duration-200 hover:border-hairline-strong"
              >
                <Icon className="h-[22px] w-[22px] text-accent" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-5 text-[20px] font-semibold leading-snug text-ink">{service.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{service.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
