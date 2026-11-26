import { useEffect, useState } from "react";
import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { IconBolt, IconGift, IconGrid, IconHome, IconTicket } from "./Bits";

const TABS = [
  { id: "top", href: "#top", key: "nav.home", Icon: IconHome },
  { id: "live", href: "#live", key: "nav.live", Icon: IconBolt },
  { id: "casino", href: "#casino", key: "nav.casino", Icon: IconGrid },
  { id: "promos", href: "#promos", key: "nav.promos", Icon: IconGift },
];

export default function BottomTabs() {
  const { t } = useLang();
  const { items, setOpen } = useBetSlip();
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = TABS.map((tab) => document.getElementById(tab.id)).filter(Boolean);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="bottombar" aria-label={t("a11y.mainNav")}>
      {TABS.map(({ id, href, key, Icon }) => (
        <a
          key={id}
          href={href}
          className={`btab ${active === id ? "is-active" : ""}`}
          aria-current={active === id ? "true" : undefined}
          onClick={() => setActive(id)}
        >
          <Icon width={20} height={20} />
          <span>{t(key)}</span>
        </a>
      ))}

      <button
        type="button"
        className="btab btab--slip"
        onClick={() => setOpen(true)}
        aria-label={t("slip.title")}
      >
        <IconTicket width={20} height={20} />
        <span>{t("nav.slip")}</span>
        {items.length > 0 && <b className="btab__badge">{items.length}</b>}
      </button>
    </nav>
  );
}
