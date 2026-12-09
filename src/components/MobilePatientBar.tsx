import { MessageCircle, Phone } from 'lucide-react';
import { siteData } from '../content/siteData';
import { defaultBookingMessage, whatsappUrl } from '../lib/clinic';

export function MobilePatientBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-canvas/98 backdrop-blur-sm pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
        <a
          href={`tel:${siteData.contact.primaryPhoneDigits}`}
          className="btn btn-secondary nums !min-h-[46px] !px-3 text-[14px]"
        >
          <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={whatsappUrl(defaultBookingMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary !min-h-[46px] !px-3 text-[14px]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Booking
        </a>
      </div>
    </div>
  );
}
