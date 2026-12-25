export default function DareButton({
  children,
  onClick,
  secondary = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        touch-manipulation
        button-shine
        group
        rounded-full
        px-7 py-3.5
        text-sm
        font-semibold
        tracking-wide
        backdrop-blur-xl
        transition-all
        duration-300
        active:scale-90
        sm:px-8
        sm:py-4

        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-red-500
        focus-visible:ring-offset-4
        focus-visible:ring-offset-black

        ${
          secondary
            ? `
              border
              border-white/20
              bg-white/[0.08]
              text-white
              shadow-[0_8px_30px_rgba(0,0,0,0.4)]
              hover:-translate-y-1
              hover:border-red-500/60
              hover:bg-red-600/20
              hover:shadow-[0_12px_35px_rgba(220,38,38,0.28)]
            `
            : `
              border
              border-red-400/40
              bg-red-600
              text-white
              shadow-[0_10px_35px_rgba(220,38,38,0.45)]
              hover:-translate-y-1
              hover:bg-red-500
              hover:shadow-[0_16px_45px_rgba(239,68,68,0.55)]
            `
        }
      `}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}

        {!secondary && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        )}
      </span>
    </button>
  );
}
