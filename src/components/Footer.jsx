import { useLang } from "../i18n";
import { IconLock } from "./Bits";

const columns = [
  {
    titleKey: "footer.betting",
    links: ["footer.terms", "footer.responsible", "footer.privacy"],
  },
  {
    titleKey: "footer.casino",
    links: ["footer.rules", "footer.faq", "footer.contact"],
  },
  {
    titleKey: "footer.help",
    links: ["footer.limits", "footer.contact", "footer.faq"],
  },
];

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="#top">
              <span className="brand__mark">d</span>
              <span className="brand__word">
                didi<span>.</span>bet
              </span>
            </a>
            <p>{t("footer.tagline")}</p>
            <div className="pay">
              <span>BTC</span>
              <span>USDT</span>
              <span>ETH</span>
              <span>PSE</span>
              <span>VISA</span>
            </div>
          </div>

          <div className="footer__cols">
            {columns.map((col) => (
              <div className="footer__col" key={col.titleKey}>
                <h4>{t(col.titleKey)}</h4>
                {col.links.map((link) => (
                  <a href="#top" key={link}>
                    {t(link)}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__age">18+</span>
          <p>
            {t("footer.age")} {t("footer.demo")}
          </p>
          <span className="footer__secure">
            <IconLock width={13} height={13} />
            SSL
          </span>
          <span className="footer__rights">{t("footer.rights")}</span>
        </div>
      </div>
    </footer>
  );
}
