import { useEffect, useState } from "react";
import Envelope from "./components/Envelope.jsx";
import Rsvp from "./components/Rsvp.jsx";
import Petals from "./components/Petals.jsx";
import { Hero, Countdown, Gallery, Venue, Footer } from './components/Sections.jsx';

if (typeof window !== "undefined") {
  if ("scrollRestoration" in window.history)
    window.history.scrollRestoration = "manual";
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}
export default function App() {
  const [phase, setPhase] = useState("closed"); // closed → opening → open

  useEffect(() => {
    if (phase !== "open") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const started = phase !== "closed";
  return (
    <>
      <main
        className={`invitation ${started ? "is-open" : ""}`}
        {...(started ? {} : { inert: "" })}
      >
        <Hero />
        <Countdown />
        {/* <Gallery /> */}
        <Venue />
        <Rsvp />
        <Footer />
      </main>
      {started && <Petals />}
      {phase !== "open" && (
        <Envelope
          onOpenStart={() => setPhase("opening")}
          onOpened={() => setPhase("open")}
        />
      )}
    </>
  );
}
