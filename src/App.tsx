import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ContactPage from "./pages/ContactPage";
import PageFade from "./components/PageFade";
import ResumePage from "./pages/ResumePage";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />

      <div className="min-h-screen bg-background text-foreground">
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
      </div>
    </HashRouter>
  );
}