import { useEffect, useState } from "react";

import CyberScene from "./scenes/CyberScene";
import Hero from "./components/hero";
import PortfolioSections from "./components/portfolioSections";
import Footer from "./components/footer";
import Loader from "./components/Loader";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [loading]);

  return (
    <main className="app" id="top">

      {loading && (
        <Loader onComplete={() => setLoading(false)} />
      )}

      <div className="scene">
        <CyberScene />
      </div>

      <Hero />

      <div id="portfolio">
        <PortfolioSections />
      </div>

      <Footer />

    </main>
  );
}

export default App;