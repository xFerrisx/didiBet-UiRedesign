import { useEffect, useState } from "react";
import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { navItems } from "../data";
import { IconMenu, IconPlus, IconSearch } from "./Bits";

export default function Header() {
  const { t, lang, setLang } = useLang();
  const { notify } = useBetSlip();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`hdr ${scrolled ? "is-scrolled" : ""}`}>
      <div className="hdr__inner container">
        <a className="brand" href="#top" aria-label="didi.bet">
          <span className="brand__mark">d</span>
          <span className="brand__word">
            didi<span>.</span>bet
          </span>
        </a>

        <nav className={`nav ${menu ? "is-open" : ""}`} aria-label="Principal">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className={`nav__link ${item.active ? "is-active" : ""}`}
              onClick={() => setMenu(false)}
            >
              {item.live && <i className="nav__live" />}
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hdr__tools">
          <div className="lang" role="group" aria-label="Idioma / Language">
            <button
              className={lang === "es" ? "is-on" : ""}
              onClick={() => setLang("es")}
              aria-pressed={lang === "es"}
            >
              ES
            </button>
            <button
              className={lang === "en" ? "is-on" : ""}
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          <button className="iconbtn hdr__search" aria-label={t("header.search")}>
            <IconSearch />
          </button>

          <div className="wallet">
            <span className="wallet__label">{t("header.balance")}</span>
            <span className="wallet__amount">$1.250.000</span>
          </div>

          <button
            className="btn btn--primary hdr__deposit"
            onClick={() => notify(t("slip.toast"))}
          >
            <IconPlus width={15} height={15} />
            <span>{t("header.deposit")}</span>
          </button>

          <button
            className="iconbtn hdr__burger"
            aria-label={t("header.menu")}
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
          >
            <IconMenu />
          </button>
        </div>
      </div>
    </header>
  );
}
