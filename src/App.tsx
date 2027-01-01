import { useCallback, useEffect, useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ContactPage from "./pages/ContactPage";
import PageFade from "./components/PageFade";
import ResumePage from "./pages/ResumePage";
import ScrollToTop from "./components/ScrollToTop";
import SplashScreen from "./components/SplashScreen";

const SPLASH_KEY = "mals-portfolio-splash-seen";

function shouldShowSplash() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return false;
  }

  try {
    return sessionStorage.getItem(SPLASH_KEY) !== "true";
  } catch {
    return false;
  }
}

export default function App() {
  const [showSplash, setShowSplash] = useState(shouldShowSplash);
  const [contentReady, setContentReady] = useState(!showSplash);

  useEffect(() => {
    if (!showSplash) return;

    const timer = window.setTimeout(() => {
      setContentReady(true);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [showSplash]);

  const finishSplash = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_KEY, "true");
    } catch {
      // Storage may be unavailable.
    }

    setContentReady(true);
    setShowSplash(false);
  }, []);

  return (
    <HashRouter>
      {showSplash && (
        <SplashScreen onFinish={finishSplash} />
      )}

      <div
        className="min-h-screen bg-background text-foreground"
        inert={showSplash}
      >
        {contentReady && (
          <>
            <ScrollToTop />
            <Navbar />

            <main className="pt-24">
              <PageFade>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/work" element={<WorkPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </PageFade>
            </main>
          </>
        )}
      </div>
    </HashRouter>
  );
}