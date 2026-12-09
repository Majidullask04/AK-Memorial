import { siteData } from '../content/siteData';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteData.contact.primaryPhoneDigits}?text=${encodeURIComponent(message)}`;
}

export function scrollToId(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

export function defaultBookingMessage(): string {
  return `Hello Dr. MD Akhtaruzzaman, I would like to book a consultation at ${siteData.brand.clinicName}.`;
}
