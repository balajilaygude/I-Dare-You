import { useState } from "react";

export default function PinModal({ expectedPin = "4080", onUnlock }) {
  const [pin, setPin] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [unlocking, setUnlocking] = useState(false);

  const verifyPin = (candidate) => {
    if (candidate === expectedPin) {
      setErrorMsg("");
      setUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 240);
      return;
    }

    setErrorMsg("Incorrect PIN. Try again.");
    setPin("");
  };

  const handleChange = (e) => {
    if (unlocking) return;
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 4);
    setPin(digitsOnly);
    setErrorMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (unlocking || pin.length === 0) return;
    verifyPin(pin);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pin-modal-title"
      className={`
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/85
        px-4
        py-6
        backdrop-blur-2xl
        transition-all
        duration-300
        ${unlocking ? "scale-105 opacity-0" : "opacity-100"}
      `}
    >
      {/* Ambient red glow behind modal */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-red-600/25 blur-[100px] animate-pulse-glow sm:h-80 sm:w-80" />

      <form
        onSubmit={handleSubmit}
        className={`
          relative
          w-full
          max-w-sm
          overflow-hidden
          rounded-4xl
          border
          border-white/20
          bg-white/[0.08]
          p-6
          text-center
          shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22)]
          backdrop-blur-2xl
          sm:p-8
          ${errorMsg ? "animate-shake border-red-500/70" : "animate-dare-enter"}
        `}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        <div className="mb-4 flex justify-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-red-400/40 bg-red-600 text-lg text-white shadow-[0_0_25px_rgba(220,38,38,0.65)]">
            🔒
          </span>
        </div>

        <h2
          id="pin-modal-title"
          className="text-xl font-black tracking-[0.22em] text-white"
        >
          DARE<span className="text-red-500">BOOK</span>
        </h2>

        <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-white/65">
          Enter PIN to open
        </p>

        <div className="mt-6">
          <input
            type="password"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={4}
            value={pin}
            onChange={handleChange}
            placeholder="••••"
            aria-label="Enter 4-digit PIN"
            className="
              w-full
              rounded-2xl
              border
              border-white/20
              bg-black/50
              px-4
              py-3.5
              text-center
              text-2xl
              font-bold
              tracking-[0.5em]
              text-white
              placeholder:text-white/25
              focus:border-red-500
              focus:outline-none
              focus:ring-2
              focus:ring-red-500/40
            "
          />
        </div>

        <p
          className={`mt-3 min-h-[1rem] text-xs font-medium tracking-wide ${
            errorMsg ? "text-red-400" : "text-white/40"
          }`}
        >
          {errorMsg || "Enter your 4-digit PIN"}
        </p>

        <button
          type="submit"
          disabled={pin.length < 4 || unlocking}
          className="
            touch-manipulation
            mt-5
            w-full
            rounded-full
            border
            border-red-400/40
            bg-red-600
            py-3.5
            text-sm
            font-semibold
            uppercase
            tracking-[0.18em]
            text-white
            shadow-[0_10px_30px_rgba(220,38,38,0.45)]
            transition-all
            duration-200
            hover:bg-red-500
            active:scale-95
            disabled:cursor-not-allowed
            disabled:opacity-45
          "
        >
          Unlock
        </button>
      </form>
    </div>
  );
}
