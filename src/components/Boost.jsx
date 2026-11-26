import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { boostPick, comboMatch, comboPicks } from "../data";
import { IconArrow, IconBolt, Reveal, SectionHead } from "./Bits";

export default function Boost() {
  const { t, lang } = useLang();
  const { toggleItem, isSelected, notify } = useBetSlip();
  const total = comboPicks.reduce((acc, pick) => acc * pick.odds, 1);

  const addCombo = () => {
    comboPicks.forEach((pick) =>
      toggleItem({
        id: `combo-${pick.id}`,
        match: comboMatch(pick, lang),
        market: pick.market[lang],
        odds: pick.odds,
      })
    );
    notify(t("slip.added"));
  };

  return (
    <section className="section container" id="boost">
      <SectionHead index="03" title={t("boost.title")} />

      <div className="boost">
        <Reveal className="boost__main">
          <span className="boost__tag">
            <IconBolt width={13} height={13} />
            {boostPick.tag[lang]}
          </span>
          <h3 className="boost__title">{boostPick.title[lang]}</h3>
          <div className="boost__price">
            <b>{boostPick.now.toFixed(2)}</b>
            <s>{boostPick.was.toFixed(2)}</s>
            <span className="chip chip--gold">{boostPick.pct}</span>
          </div>
          <p className="boost__market">{boostPick.market[lang]}</p>
          <button
            className="btn btn--dark"
            onClick={() =>
              toggleItem({
                id: boostPick.id,
                match: boostPick.title[lang],
                market: `${boostPick.market[lang]} · ${t("boost.improved")}`,
                odds: boostPick.now,
              })
            }
          >
            {t("boost.add")}
            <IconArrow width={15} height={15} />
          </button>
          <span className="boost__ring" aria-hidden="true" />
          <span className="boost__ring boost__ring--2" aria-hidden="true" />
        </Reveal>

        <Reveal className="combo" delay={90}>
          <div className="combo__head">
            <h3>{t("boost.multi")}</h3>
            <span className="chip chip--soft">+10%</span>
          </div>

          <ul className="combo__list">
            {comboPicks.map((pick) => (
              <li key={pick.id} className="combo__row">
                <span className="combo__check">
                  <i />
                </span>
                <span className="combo__text">
                  <b>{comboMatch(pick, lang)}</b>
                  <em>{pick.market[lang]}</em>
                </span>
                <span className="combo__odd">{pick.odds.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="combo__foot">
            <div>
              <span>{t("boost.total")}</span>
              <b>{total.toFixed(2)}</b>
            </div>
            <button className="btn btn--primary" onClick={addCombo}>
              {t("boost.add")}
              <IconArrow width={15} height={15} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
