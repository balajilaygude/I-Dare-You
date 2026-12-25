const SECTIONS = [
  { id: "dare", label: "Dares", badge: "50" },
  { id: "hobby", label: "10m Hobbies", badge: "10m" },
  { id: "fun", label: "Fun Mode", badge: "FUN" },
];

export default function SectionTabs({ activeSection, onChange }) {
  return (
    <nav
      aria-label="Sections"
      className="
        inline-flex
        w-full
        max-w-md
        items-center
        justify-center
        gap-1
        rounded-full
        border
        border-white/15
        bg-white/[0.06]
        p-1
        shadow-[0_8px_32px_rgba(0,0,0,0.45)]
        backdrop-blur-xl
        sm:w-auto
        sm:max-w-none
        sm:gap-1.5
        sm:p-1.5
      "
    >
      {SECTIONS.map((section) => {
        const isActive = activeSection === section.id;

        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onChange(section.id)}
            aria-pressed={isActive}
            className={`
              touch-manipulation
              relative
              flex
              flex-1
              items-center
              justify-center
              gap-1.5
              rounded-full
              px-2.5
              py-2.5
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.08em]
              whitespace-nowrap
              transition-all
              duration-300
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-red-500
              sm:flex-initial
              sm:gap-2
              sm:px-5
              sm:py-2
              sm:text-sm
              sm:tracking-[0.14em]
              ${
                isActive
                  ? "bg-red-600 text-white shadow-[0_0_24px_rgba(220,38,38,0.55)]"
                  : "text-white/65 hover:bg-white/[0.08] hover:text-white"
              }
            `}
          >
            <span>{section.label}</span>
            <span
              className={`
                hidden
                rounded-full
                px-2
                py-0.5
                text-[10px]
                font-bold
                tracking-wider
                sm:inline-block
                ${
                  isActive
                    ? "bg-black/30 text-white"
                    : "bg-white/10 text-white/60"
                }
              `}
            >
              {section.badge}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
