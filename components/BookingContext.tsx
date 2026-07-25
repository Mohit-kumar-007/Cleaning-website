"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { Service } from "@/lib/data";

const BookingModal = dynamic(() => import("./BookingModal"), { ssr: false });

type BookingContextValue = {
  openBooking: (service: Service) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState<Service | null>(null);

  return (
    <BookingContext.Provider value={{ openBooking: setService }}>
      {children}
      {service && (
        <BookingModal service={service} onClose={() => setService(null)} />
      )}
    </BookingContext.Provider>
  );
}
