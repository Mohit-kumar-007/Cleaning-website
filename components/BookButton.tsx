"use client";

import type { ReactNode } from "react";
import type { Service } from "@/lib/data";
import { useBooking } from "./BookingContext";

export default function BookButton({
  service,
  className,
  children,
}: {
  service: Service;
  className?: string;
  children: ReactNode;
}) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking(service)} className={className}>
      {children}
    </button>
  );
}
