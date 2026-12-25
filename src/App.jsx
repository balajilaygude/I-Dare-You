import { useEffect, useState } from "react";
import DareButton from "./components/DareButton";
import DareCard from "./components/DareCard";
import Footer from "./components/Footer";
import PinModal from "./components/PinModal";
import SectionTabs from "./components/SectionTabs";
import { useDares } from "./hooks/useDares";
import { useFunMode } from "./hooks/useFunMode";
import { useHobbies } from "./hooks/useHobbies";

const APP_PIN = "4080";

const SECTION_COPY = {
  dare: {
    eyebrow: "Are you ready?",
    heading: "Give me a dare.",
    cta: "Give Me a Dare",
    cardLabel: "Your dare",
    nextCta: "Next Dare",
    footerLabel: "dare",
  },
  hobby: {
    eyebrow: "Got 10 minutes?",
    heading: "Start a small hobby.",
    cta: "Give Me a Hobby",
    cardLabel: "10-Minute Hobby",
    nextCta: "Next Hobby",
    footerLabel: "hobby",
  },
  fun: {
    eyebrow: "Fun Mode Live",
    heading: "Drop into fun mode.",
    cta: "Spin Fun Mode",
    cardLabel: "Fun Mode Prompt",
    nextCta: "Next Fun Prompt",
    footerLabel: "fun mode",
  },
};

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeSection, setActiveSection] = useState("dare");
  const [installPrompt, setInstallPrompt] = useState(null);

  const {
    currentDare,
    getNextDare,
    clearHistory: clearDareHistory,
  } = useDares();

  const {
    currentHobby,
    getNextHobby,
    clearHistory: clearHobbyHistory,
  } = useHobbies();

  const {
    currentFun,
    getNextFun,
    clearHistory: clearFunHistory,
  } = useFunMode();

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    const handleInstalled = () => {
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  const handleLock = () => {
    setIsUnlocked(false);
  };

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice?.outcome === "accepted") {
      setInstallPrompt(null);
    }
  };

  const sectionState = {
    dare: {
      item: currentDare,
      next: getNextDare,
      clear: clearDareHistory,
      aria: "Dares Section",
    },
    hobby: {
      item: currentHobby,
      next: getNextHobby,
      clear: clearHobbyHistory,
      aria: "10-Minute Hobbies Section",
    },
    fun: {
      item: currentFun,
      next: getNextFun,
      clear: clearFunHistory,
      aria: "Fun Mode Section",
    },
  };

  const active = sectionState[activeSection];
  const copy = SECTION_COPY[activeSection];

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[#060608] text-white">
      {!isUnlocked && (
        <PinModal expectedPin={APP_PIN} onUnlock={handleUnlock} />
      )}

      {/* Live animated red, white, and black ambient background */}
      <div
        className="
          pointer-events-none
          absolute
          -left-32
          -top-32
          h-[22rem]
          w-[22rem]
          rounded-full
          bg-red-600/25
          blur-[100px]
          animate-aurora
          sm:h-[28rem]
          sm:w-[28rem]
          sm:blur-[110px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-36
          -right-32
          h-[22rem]
          w-[22rem]
          rounded-full
          bg-red-700/20
          blur-[100px]
          animate-float-reverse
          sm:h-[28rem]
          sm:w-[28rem]
          sm:blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-64
          w-64
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white/[0.06]
          blur-[85px]
          animate-pulse-glow
          sm:h-72
          sm:w-72
        "
      />

      {/* Live floating red & white particles */}
      <div
        className="
          pointer-events-none
          absolute
          left-[12%]
          top-[35%]
          h-3
          w-3
          rounded-full
          bg-red-500/80
          shadow-[0_0_18px_rgba(239,68,68,0.9)]
          animate-float-slow
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          right-[15%]
          top-[25%]
          h-2.5
          w-2.5
          rounded-full
          bg-white/70
          shadow-[0_0_14px_rgba(255,255,255,0.75)]
          animate-float-reverse
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-[22%]
          left-[20%]
          h-2
          w-2
          rounded-full
          bg-red-400/75
          shadow-[0_0_12px_rgba(248,113,113,0.85)]
          animate-pulse-glow
        "
      />

      {/* Header & Section Switcher */}
      <header className="relative z-10 flex w-full flex-col items-center gap-4 px-4 pt-[max(1.25rem,env(safe-area-inset-top))] sm:gap-5 sm:px-6">
        <div className="flex items-center gap-3">
          <h1 className="text-center text-base font-black tracking-[0.3em] text-white sm:text-lg sm:tracking-[0.35em]">
            DARE<span className="text-red-500">BOOK</span>
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-600/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
            </span>
            Live
          </span>
        </div>

        <SectionTabs
          activeSection={activeSection}
          onChange={setActiveSection}
        />
      </header>

      {/* Main */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
        <section
          aria-label={active.aria}
          className="flex w-full max-w-3xl flex-col items-center"
        >
          {!active.item ? (
            <div
              key={`empty-${activeSection}`}
              className="
                animate-dare-enter
                flex
                w-full
                max-w-xl
                flex-col
                items-center
                rounded-4xl
                border
                border-white/15
                bg-white/[0.05]
                px-6
                py-10
                text-center
                shadow-[0_25px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)]
                backdrop-blur-2xl
                sm:px-12
                sm:py-16
              "
            >
              <div
                className="
                  mb-4
                  rounded-full
                  border
                  border-red-500/30
                  bg-red-600/15
                  px-4
                  py-1.5
                  text-[11px]
                  font-semibold
                  uppercase
                  tracking-[0.22em]
                  text-red-400
                  sm:mb-5
                  sm:text-xs
                "
              >
                {copy.eyebrow}
              </div>

              <h2
                className="
                  mb-8
                  max-w-xl
                  text-3xl
                  font-bold
                  tracking-[-0.04em]
                  text-white
                  sm:mb-10
                  sm:text-6xl
                "
              >
                {copy.heading}
              </h2>

              <DareButton onClick={active.next}>{copy.cta}</DareButton>
            </div>
          ) : (
            <div className="flex w-full flex-col items-center">
              <p
                className="
                  mb-5
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.28em]
                  text-red-400
                  sm:mb-8
                "
              >
                {copy.cardLabel}
              </p>

              <DareCard
                key={`${activeSection}-${active.item.id}`}
                item={active.item}
                mode={activeSection}
              />

              <div className="mt-8 sm:mt-10">
                <DareButton onClick={active.next} secondary>
                  {copy.nextCta}
                </DareButton>
              </div>
            </div>
          )}
        </section>
      </div>

      <Footer
        onClear={active.clear}
        onLock={handleLock}
        onInstall={handleInstall}
        canInstall={Boolean(installPrompt)}
        sectionLabel={copy.footerLabel}
      />
    </main>
  );
}
