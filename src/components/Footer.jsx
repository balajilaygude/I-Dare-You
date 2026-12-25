export default function Footer({
  onClear,
  onLock,
  onInstall,
  canInstall = false,
  sectionLabel = "dare",
}) {
  const handleClear = () => {
    const confirmed = window.confirm(
      `Clear your ${sectionLabel} history? Previously shown items can appear again.`
    );

    if (confirmed) {
      onClear();
    }
  };

  return (
    <footer className="relative z-10 w-full px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={handleClear}
          className="
            touch-manipulation
            rounded-full
            border
            border-white/10
            bg-white/[0.04]
            px-4
            py-2
            text-xs
            text-white/50
            backdrop-blur-md
            transition-all
            hover:border-red-500/40
            hover:text-white
          "
        >
          clear {sectionLabel} history
        </button>

        {onLock && (
          <button
            type="button"
            onClick={onLock}
            className="
              touch-manipulation
              rounded-full
              border
              border-white/10
              bg-white/[0.04]
              px-4
              py-2
              text-xs
              text-white/50
              backdrop-blur-md
              transition-all
              hover:border-red-500/40
              hover:text-red-400
            "
          >
            lock app
          </button>
        )}

        {canInstall && (
          <button
            type="button"
            onClick={onInstall}
            className="
              touch-manipulation
              rounded-full
              border
              border-red-500/40
              bg-red-600/20
              px-4
              py-2
              text-xs
              font-semibold
              text-red-300
              backdrop-blur-md
              transition-all
              hover:bg-red-600
              hover:text-white
            "
          >
            install app
          </button>
        )}
      </div>
    </footer>
  );
}
