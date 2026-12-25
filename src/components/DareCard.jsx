export default function DareCard({ item, dare, mode = "dare" }) {
  const cardItem = item ?? dare;

  if (!cardItem) return null;

  const isHobby = mode === "hobby";
  const isFun = mode === "fun";

  const icon = isHobby ? "⏱" : isFun ? "⚡" : "✦";
  const badgeText = isHobby
    ? `${cardItem.category} • 10 Min`
    : isFun
      ? `${cardItem.vibe} • Fun Mode`
      : null;
  const footerText = isHobby
    ? "Start in 10 minutes."
    : isFun
      ? "Have fun with it."
      : "Do it.";

  return (
    <div className="w-full max-w-2xl animate-dare-enter">
      <div className="card-float relative">
        {/* Live pulsing red & white ambient glow */}
        <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-red-600/35 via-white/10 to-red-900/30 blur-2xl animate-pulse-glow" />

        {/* Glassmorphic Card */}
        <div
          className="
            relative
            overflow-hidden
            rounded-4xl
            border
            border-white/20
            bg-white/[0.08]
            px-5
            py-8
            shadow-[0_25px_80px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]
            backdrop-blur-2xl
            sm:px-12
            sm:py-14
          "
        >
          {/* Glass highlight sheen */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

          {/* Live rotating subtle orbital ring */}
          <div
            className="
              pointer-events-none
              absolute
              -right-14
              -top-14
              h-40
              w-40
              rounded-full
              border
              border-dashed
              border-red-500/25
              animate-orbit-slow
            "
          />

          {/* Small decorative red orb */}
          <div
            className="
              pointer-events-none
              absolute
              -right-8
              -top-8
              h-28
              w-28
              rounded-full
              bg-red-600/20
              blur-md
            "
          />

          {/* Another decorative ring */}
          <div
            className="
              pointer-events-none
              absolute
              -bottom-10
              -left-10
              h-32
              w-32
              rounded-full
              border
              border-white/10
            "
          />

          <div className="relative">
            <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
              <span
                className="
                  inline-flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-red-400/40
                  bg-red-600
                  text-sm
                  text-white
                  shadow-[0_0_20px_rgba(220,38,38,0.55)]
                "
              >
                {icon}
              </span>

              {badgeText && (
                <span
                  className="
                    rounded-full
                    border
                    border-white/15
                    bg-black/40
                    px-3.5
                    py-1
                    text-[11px]
                    font-semibold
                    uppercase
                    tracking-[0.2em]
                    text-red-400
                  "
                >
                  {badgeText}
                </span>
              )}
            </div>

            {(isHobby || isFun) && cardItem.title && (
              <h3
                className="
                  mb-3
                  text-center
                  text-lg
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-red-400
                  sm:text-xl
                "
              >
                {cardItem.title}
              </h3>
            )}

            <p
              className="
                text-center
                text-xl
                font-medium
                leading-[1.25]
                tracking-tight
                text-white
                sm:text-4xl
                sm:leading-[1.2]
              "
            >
              {cardItem.text}
            </p>

            <div className="mt-8 flex justify-center">
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-white/40">
                {footerText}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
