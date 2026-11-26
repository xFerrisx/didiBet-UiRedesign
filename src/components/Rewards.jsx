import { useEffect, useState } from "react";
import { localeOf, useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { jackpots, leaderboard } from "../data";
import { CountUp, IconArrow, IconBolt, IconCheck, Reveal } from "./Bits";

export default function Rewards() {
  const { t, lang } = useLang();
  const { notify } = useBetSlip();
  const [values, setValues] = useState(() => jackpots.map((item) => item.value));

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setValues((prev) =>
        prev.map((value, i) => value + Math.round((i + 1) * (6 + Math.random() * 28)))
      );
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const top = leaderboard[0].points;

  return (
    <section className="section container" id="rewards">
      <Reveal className="jackpot">
        <div className="jackpot__head">
          <span className="chip chip--gold">
            <IconBolt width={13} height={13} />
            {t("rewards.jackpot")}
          </span>
          <h2>{t("rewards.grows")}</h2>
        </div>

        <div className="jackpot__stats">
          {jackpots.map((item, i) => (
            <div className="jackpot__stat" key={item.label}>
              <span>{item.label}</span>
              <b>
                <CountUp value={values[i]} prefix="$" />
              </b>
            </div>
          ))}
        </div>

        <button className="btn btn--gold" onClick={() => notify(t("slip.toast"))}>
          {t("rewards.play")}
          <IconArrow width={16} height={16} />
        </button>
        <span className="jackpot__glow" aria-hidden="true" />
      </Reveal>

      <div className="rewards">
        <Reveal className="card streak" delay={60}>
          <div className="card__head">
            <h3>{t("rewards.streakTitle")}</h3>
            <span className="chip chip--soft">{t("rewards.streakDay")}</span>
          </div>

          <div className="streak__days">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <span
                key={day}
                className={`streak__day ${day < 3 ? "is-done" : ""} ${
                  day === 3 ? "is-today" : ""
                } ${day === 7 ? "is-gift" : ""}`}
              >
                {day < 3 ? <IconCheck width={14} height={14} /> : day}
              </span>
            ))}
          </div>

          <p className="streak__hint">{t("rewards.streakHint")}</p>
          <div className="streak__bar">
            <i style={{ width: "42%" }} />
          </div>
        </Reveal>

        <Reveal className="card board" delay={120}>
          <div className="card__head">
            <h3>{t("rewards.leaderTitle")}</h3>
            <span className="board__cols">
              {t("rewards.points")}
            </span>
          </div>

          <ul className="board__list">
            {leaderboard.map((row, i) => (
              <li className={`board__row ${row.you ? "is-you" : ""}`} key={row.id}>
                <span className={`board__rank r${i + 1}`}>{i + 1}</span>
                <span className="board__id">
                  {row.id}
                  {row.you && <em>{t("rewards.you")}</em>}
                </span>
                <span className="board__track">
                  <i style={{ width: `${Math.round((row.points / top) * 100)}%` }} />
                </span>
                <b className="board__pts">{row.points.toLocaleString(localeOf(lang))}</b>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
