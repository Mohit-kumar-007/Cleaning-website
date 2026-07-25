"use client";

import { useState, type FormEvent } from "react";
import { areasServed } from "@/lib/data";
import { PinIcon } from "./icons";

export default function LocationBar() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<"idle" | "yes" | "no">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const v = value.trim().toLowerCase();
    if (!v) return;
    const found = areasServed.some(
      (a) => a.toLowerCase().includes(v) || v.includes(a.toLowerCase())
    );
    setResult(found ? "yes" : "no");
  }

  return (
    <div id="check" className="mx-auto -mt-8 max-w-4xl px-6">
      <div className="reveal flex flex-col gap-5 rounded-[20px] bg-ink-950 p-7 shadow-2xl shadow-ink-950/30 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 text-white sm:max-w-[46%]">
          <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
          <div>
            <p className="font-display text-base font-semibold">
              Is Chamkeela in your area yet?
            </p>
            <p className="mt-1 text-sm text-ink-100/70">
              We&apos;re expanding across Jaipur street by street — check before you plan a booking.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-2 sm:max-w-sm">
          <div className="flex gap-2">
            <input
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setResult("idle");
              }}
              placeholder="e.g. Malviya Nagar, C-Scheme…"
              aria-label="Enter your Jaipur locality"
              className="w-full min-w-0 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 font-body text-sm text-white placeholder:text-ink-100/40 focus-visible:bg-white/15"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-orange-500 px-5 py-2.5 font-body text-sm font-semibold text-ink-950 transition hover:bg-orange-600"
            >
              Check
            </button>
          </div>
          <p
            className={`min-h-[1.2em] font-data text-xs ${
              result === "yes"
                ? "text-mint-500"
                : result === "no"
                ? "text-orange-500"
                : "text-transparent"
            }`}
            role="status"
          >
            {result === "yes" &&
              "✓ Good news — we serve this area. Booking opens here first."}
            {result === "no" &&
              "✕ Not live here yet — join the waitlist and we'll notify you."}
            {result === "idle" && "placeholder"}
          </p>
        </form>
      </div>
    </div>
  );
}
