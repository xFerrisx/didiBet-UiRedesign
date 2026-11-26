import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { leagues, promoTiles } from "../data";
import { IconArrow, IconBolt, IconShield, IconStar, Reveal, SectionHead } from "./Bits";

const promoIcons = [IconShield, IconStar, IconBolt];

export default function Spotlight() {
  const { t, lang } = useLang();
  const { notify } = useBetSlip();

  return (
    <>
      <section className="section container" id="leagues">
        <SectionHead
          index="04"
          title={t("leagues.title")}
          action={
            <a className="link" href="#leagues">
              {t("leagues.viewAll")}
              <IconArrow width={15} height={15} />
            </a>
          }
        />

        <div className="leagues">
          {leagues.map((league, i) => (
            <Reveal className="league" key={league.es} delay={i * 40}>
              <span
                className="league__bar"
                style={{
                  background: `linear-gradient(180deg, ${league.c1}, ${league.c2})`,
                }}
              />
              <span className="league__name">{league[lang]}</span>
              <span className="league__events">
                {league.events} {t("leagues.events")}
              </span>
              <span className="league__arrow">
                <IconArrow width={14} height={14} />
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container" id="promos">
        <SectionHead index="05" title={t("promos.title")} />

        <div className="promos">
          {promoTiles.map((promo, i) => {
            const Icon = promoIcons[i];
            return (
              <Reveal className={`promo promo--${promo.theme}`} key={promo.title.es} delay={i * 70}>
                <span className="promo__icon">
                  <Icon width={18} height={18} />
                </span>
                <span className="promo__badge">{promo.badge[lang]}</span>
                <h3>{promo.title[lang]}</h3>
                <p>{promo.body[lang]}</p>
                <button
                  className="promo__cta"
                  onClick={() => notify(t("slip.toast"))}
                >
                  {t("promos.cta")}
                  <IconArrow width={14} height={14} />
                </button>
                <span className="promo__shine" aria-hidden="true" />
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
