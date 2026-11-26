import { useEffect, useState } from "react";
import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { liveMatches, sports, teamName } from "../data";
import { Crest, IconArrow, IconStar, Reveal, SectionHead } from "./Bits";

export default function LiveNow() {
  const { t, lang } = useLang();
  const { toggleItem, isSelected } = useBetSlip();
  const [rows, setRows] = useState(liveMatches);
  const [flash, setFlash] = useState({});
  const [sport, setSport] = useState("all");

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const rowIndex = Math.floor(Math.random() * 3);
      const oddIndex = Math.floor(Math.random() * 3);
      const key = `${rows[rowIndex].id}-${oddIndex}`;
      const dir = Math.random() < 0.5 ? "up" : "down";

      setRows((prev) =>
        prev.map((row, i) => {
          if (i !== rowIndex) return row;
          const next = [...row.odds];
          const delta = (0.02 + Math.random() * 0.08) * (dir === "up" ? 1 : -1);
          next[oddIndex] = Math.max(1.05, Number((next[oddIndex] + delta).toFixed(2)));
          return { ...row, odds: next };
        })
      );
      setFlash((prev) => ({ ...prev, [key]: dir }));
      setTimeout(() => {
        setFlash((prev) => {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        });
      }, 1100);
    }, 3600);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible =
    sport === "all" ? rows : rows.filter((row) => row.sport === sport);

  return (
    <section className="section container" id="live">
      <SectionHead
        index="01"
        title={t("live.title")}
        meta={
          <span className="chip chip--live">
            <i className="live-dot" />
            {rows.length} {t("live.badge")}
          </span>
        }
        action={
          <a className="link" href="#featured">
            {t("live.viewAll")}
            <IconArrow width={15} height={15} />
          </a>
        }
      />

      <div className="pills" role="tablist" aria-label="Deportes">
        {sports.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={sport === s.id}
            className={`pill ${sport === s.id ? "is-on" : ""}`}
            onClick={() => setSport(s.id)}
          >
            {lang === "en" ? s.en : s.es}
            <em>{s.count}</em>
          </button>
        ))}
      </div>

      <Reveal className="live">
        <div className="live__head">
          <span>{t("live.market")}</span>
          <span className="live__head-odds">1 · X · 2</span>
        </div>

        {visible.length === 0 && <p className="live__empty">—</p>}

        {visible.map((row) => (
          <div className="live__row" key={row.id}>
            <div className="live__meta">
              <span className="live__clock">
                <i className="live-dot" />
                {row.clock}
              </span>
              <span className="live__league">{row.league[lang]}</span>
            </div>

            <div className="live__teams">
              {row.teams.map((team, i) => (
                <div className="live__team" key={team.code}>
                  <Crest team={team} size={26} />
                  <span className="live__team-name">{teamName(team, lang)}</span>
                  <b className="live__score">{row.score[i]}</b>
                </div>
              ))}
            </div>

            <div className={`live__odds live__odds--${row.odds.length}`}>
              {row.odds.map((price, i) => {
                const id = `${row.id}-${i}`;
                const direction = flash[id];
                return (
                  <button
                    key={id}
                    className={`odd ${isSelected(id) ? "is-on" : ""} ${
                      direction ? `is-${direction}` : ""
                    }`}
                    onClick={() =>
                      toggleItem({
                        id,
                        match: `${teamName(row.teams[0], lang)} — ${teamName(
                          row.teams[1],
                          lang
                        )}`,
                        market: `${row.market[lang]} · ${row.labels[i]}`,
                        odds: price,
                        live: true,
                      })
                    }
                    aria-pressed={isSelected(id)}
                  >
                    <span className="odd__label">{row.labels[i]}</span>
                    <span className="odd__price">{price.toFixed(2)}</span>
                  </button>
                );
              })}
            </div>

            <button className="iconbtn live__fav" aria-label={t("live.fav")}>
              <IconStar width={16} height={16} />
            </button>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
