import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { siteData } from '../content/siteData';
import { scrollToId } from '../lib/clinic';
import { BookingContext, type ConsultationType } from './booking-context';

export function BookingProvider({ children }: { children: ReactNode }) {
  const [chamber, setChamber] = useState<string>(siteData.chambers[0].address);
  const [consultationType, setConsultationType] = useState<ConsultationType>('First Consultation');
  const [focusRequest, setFocusRequest] = useState(0);

  const bookForChamber = useCallback((address: string) => {
    setChamber(address);
    setFocusRequest((value) => value + 1);
    scrollToId('contact');
  }, []);

  const value = useMemo(
    () => ({
      chamber,
      setChamber,
      consultationType,
      setConsultationType,
      focusRequest,
      bookForChamber,
    }),
    [chamber, consultationType, focusRequest, bookForChamber],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
