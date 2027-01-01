
import { useEffect } from "react";

type SplashScreenProps = {
  onFinish: () => void;
};

export default function SplashScreen({
  onFinish,
}: SplashScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 2600);

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMotionChange = () => {
      if (motion.matches) onFinish();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onFinish();
    };

    motion.addEventListener("change", handleMotionChange);
    window.addEventListener("keydown", handleKeyDown);

    handleMotionChange();

    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", handleMotionChange);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onFinish]);

  return (
    <div className="splash-screen" aria-hidden="true">
      <div className="splash-content">
        <div className="splash-logo">
          <svg
            className="splash-ring splash-ring-emerald"
            viewBox="0 0 160 160"
            fill="none"
          >
            <rect
              x="8"
              y="8"
              width="144"
              height="144"
              rx="38"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="180 340"
              strokeLinecap="round"
            />
          </svg>

          <svg
            className="splash-ring splash-ring-violet"
            viewBox="0 0 160 160"
            fill="none"
          >
            <rect
              x="16"
              y="16"
              width="128"
              height="128"
              rx="32"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="150 310"
              strokeLinecap="round"
            />
          </svg>

          <div className="splash-mark">
            <span className="bg-gradient-to-r from-emerald to-violet bg-clip-text text-transparent">
              M.
            </span>
          </div>
        </div>

        <div className="splash-signature brand-signature">
          Malwina.
        </div>

        <div className="splash-code">
          {"</>"}
        </div>

        <p className="splash-motto">
          FROM CODE TO CREATION.
        </p>

        <div className="splash-progress">
          <div className="splash-progress-fill" />
        </div>
      </div>
    </div>
  );
}
