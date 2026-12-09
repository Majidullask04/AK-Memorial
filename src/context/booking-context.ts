import { createContext, useContext } from 'react';

export const consultationTypes = ['First Consultation', 'Follow-Up Visit', 'Acute Concern'] as const;

export type ConsultationType = (typeof consultationTypes)[number];

export type BookingContextValue = {
  chamber: string;
  setChamber: (value: string) => void;
  consultationType: ConsultationType;
  setConsultationType: (value: ConsultationType) => void;
  focusRequest: number;
  bookForChamber: (address: string) => void;
};

export const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used inside BookingProvider');
  }
  return context;
}
