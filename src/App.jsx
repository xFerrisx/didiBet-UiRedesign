import { useCallback, useEffect, useMemo, useState } from "react";
import { dict, LangContext } from "./i18n";
import { BetSlipProvider } from "./betslip";
import Header from "./components/Header";
import Ticker from "./components/Ticker";
import Hero from "./components/Hero";
import LiveNow from "./components/LiveNow";
import Featured from "./components/Featured";
import Boost from "./components/Boost";
import Spotlight from "./components/Spotlight";
import CasinoRails from "./components/CasinoRails";
import Rewards from "./components/Rewards";
import Footer from "./components/Footer";
import Betslip from "./components/Betslip";
import BottomTabs from "./components/BottomTabs";
import "./styles.css";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("didi.lang") || "es";
    } catch {
      return "es";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("didi.lang", lang);
    } catch {
      /* storage may be unavailable */
    }
  }, [lang]);

  const t = useCallback((key) => dict[lang][key] ?? key, [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return (
    <LangContext.Provider value={value}>
      <BetSlipProvider>
        <div className="app">
          <Header />
          <Ticker />
          <main className="page">
            <Hero />
            <LiveNow />
            <Featured />
            <Boost />
            <Spotlight />
            <CasinoRails />
            <Rewards />
          </main>
          <Footer />
          <Betslip />
          <BottomTabs />
        </div>
      </BetSlipProvider>
    </LangContext.Provider>
  );
}
