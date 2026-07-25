"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Service } from "@/lib/data";
import { CheckShieldIcon, CloseIcon } from "./icons";
import OtpBoxes from "./OtpBoxes";

const ParticleBurst = dynamic(() => import("./ParticleBurst"), { ssr: false });

type Phase =
  | "details"
  | "phone"
  | "otp"
  | "otp-verifying"
  | "otp-success"
  | "payment"
  | "paying"
  | "success";

export default function BookingModal({
  service,
  onClose,
}: {
  service: Service;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("details");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [payMethod, setPayMethod] = useState<"upi" | "card">("upi");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    const timerList = timers.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      timerList.forEach(clearTimeout);
    };
  }, [onClose]);

  function after(ms: number, fn: () => void) {
    timers.current.push(setTimeout(fn, ms));
  }

  function handleVerifyOtp() {
    setPhase("otp-verifying");
    after(700, () => setPhase("otp-success"));
  }

  function handlePay() {
    setPhase("paying");
    after(800, () => setPhase("success"));
  }

  const otpComplete = otp.every((d) => d.length === 1);
  const phoneValid = /^[6-9]\d{9}$/.test(phoneNumber);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Book ${service.name}`}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink-950/60 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-t-3xl bg-paper-card p-7 shadow-2xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-orange-500 hover:text-orange-600"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        {phase === "details" && (
          <div>
            <p className="font-data text-xs uppercase tracking-wide text-mint-600">
              Design preview — demo flow
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              {service.name}
            </h2>
            <div className="mt-5 space-y-2 rounded-2xl border border-line bg-paper p-4 font-data text-sm">
              <div className="flex justify-between">
                <span className="text-ink-soft">Price ({service.unit})</span>
                <span className="font-semibold text-ink">
                  ₹{service.price.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Slot</span>
                <span className="text-ink">Tomorrow, 10:00 AM</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPhase("phone")}
              className="mt-6 w-full rounded-full bg-ink-950 py-3.5 font-body text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Continue
            </button>
          </div>
        )}

        {phase === "phone" && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Verify your number
            </h2>
            <p className="mt-1.5 text-sm text-ink-soft">
              We&apos;ll text a one-time code to confirm this booking is yours.
            </p>
            <div className="mt-6 flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-3">
              <span className="font-data text-sm text-ink-soft">+91</span>
              <input
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))
                }
                inputMode="numeric"
                placeholder="98765 43210"
                aria-label="Phone number"
                className="w-full bg-transparent font-data text-sm text-ink outline-none"
                autoFocus
              />
            </div>
            <button
              type="button"
              disabled={!phoneValid}
              onClick={() => setPhase("otp")}
              className="mt-6 w-full rounded-full bg-orange-500 py-3.5 font-body text-sm font-semibold text-ink-950 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send OTP
            </button>
          </div>
        )}

        {(phase === "otp" || phase === "otp-verifying" || phase === "otp-success") && (
          <div className="relative text-center">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Enter the code
            </h2>
            <p className="mt-1.5 text-sm text-ink-soft">
              Sent to +91 {phoneNumber || "98765 43210"} — try any 4 digits, this is a demo.
            </p>
            <div className="mt-7">
              <OtpBoxes value={otp} onChange={setOtp} disabled={phase !== "otp"} />
            </div>

            {phase === "otp-verifying" && (
              <p className="mt-6 font-data text-xs uppercase tracking-wide text-ink-soft">
                Verifying…
              </p>
            )}

            {phase === "otp-success" && (
              <div className="relative mt-6 flex flex-col items-center">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <ParticleBurst triggerKey="otp" color="#2bb98f" count={70} spread={1.4} />
                  <CheckShieldIcon className="h-11 w-11 text-mint-600" />
                </div>
                <p className="mt-2 font-body text-sm font-semibold text-mint-600">
                  Number verified
                </p>
              </div>
            )}

            {phase === "otp" && (
              <button
                type="button"
                disabled={!otpComplete}
                onClick={handleVerifyOtp}
                className="mt-7 w-full rounded-full bg-orange-500 py-3.5 font-body text-sm font-semibold text-ink-950 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Verify
              </button>
            )}

            {phase === "otp-success" && (
              <button
                type="button"
                onClick={() => setPhase("payment")}
                className="mt-7 w-full rounded-full bg-ink-950 py-3.5 font-body text-sm font-semibold text-white"
              >
                Continue to payment
              </button>
            )}
          </div>
        )}

        {(phase === "payment" || phase === "paying") && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Pay to confirm
            </h2>
            <p className="mt-1.5 text-sm text-ink-soft">
              Fixed price, no surprises after the job is done.
            </p>

            <div className="mt-5 flex gap-2.5">
              {(["upi", "card"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={phase === "paying"}
                  onClick={() => setPayMethod(m)}
                  className={`flex-1 rounded-xl border px-4 py-3 font-body text-sm font-semibold transition ${
                    payMethod === m
                      ? "border-orange-500 bg-orange-100 text-orange-600"
                      : "border-line text-ink-soft"
                  }`}
                >
                  {m === "upi" ? "UPI" : "Card"}
                </button>
              ))}
            </div>

            <div className="mt-5 flex justify-between rounded-2xl border border-line bg-paper p-4 font-data text-sm">
              <span className="text-ink-soft">Total payable</span>
              <span className="font-semibold text-ink">
                ₹{service.price.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              type="button"
              disabled={phase === "paying"}
              onClick={handlePay}
              className="mt-6 w-full rounded-full bg-ink-950 py-3.5 font-body text-sm font-semibold text-white transition disabled:opacity-70"
            >
              {phase === "paying"
                ? "Processing payment…"
                : `Pay ₹${service.price.toLocaleString("en-IN")}`}
            </button>
          </div>
        )}

        {phase === "success" && (
          <div className="relative flex flex-col items-center py-3 text-center">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <ParticleBurst triggerKey="pay" color="#f26a1b" count={160} spread={2.2} />
              <CheckShieldIcon className="h-14 w-14 text-orange-600" />
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">
              Booking confirmed
            </h2>
            <p className="mt-1.5 max-w-[30ch] text-sm text-ink-soft">
              {service.name} is booked for tomorrow, 10:00 AM. We&apos;ll send the
              professional&apos;s details by SMS.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full rounded-full bg-orange-500 py-3.5 font-body text-sm font-semibold text-ink-950 transition hover:bg-orange-600"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
