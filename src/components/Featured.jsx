import { useRef, useState } from "react";
import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { featuredMatches, teamName } from "../data";
import { Crest, IconChevron, IconStar, Reveal, SectionHead } from "./Bits";

export default function Featured() {
  const { t, lang } = useLang();
  const { toggleItem, isSelected } = useBetSlip();
  const railRef = useRef(null);
  const [favs, setFavs] = useState(() => new Set());
  const [day, setDay] = useState("today");

  const scrollBy = (dir) =>
    railRef.current?.scrollBy({ left: dir * 330, behavior: "smooth" });

  const toggleFav = (id) =>
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className="section container" id="featured">
      <SectionHead
        index="02"
        title={t("featured.title")}
        action={
          <div className="shead__action">
            <div className="seg" role="tablist">
              <button
                className={day === "today" ? "is-on" : ""}
                onClick={() => setDay("today")}
              >
                {t("featured.today")}
              </button>
              <button
                className={day === "tomorrow" ? "is-on" : ""}
                onClick={() => setDay("tomorrow")}
              >
                {t("featured.tomorrow")}
              </button>
            </div>
            <button
              className="roundbtn roundbtn--sm"
              onClick={() => scrollBy(-1)}
              aria-label="Anterior"
            >
              <IconChevron dir="left" width={16} height={16} />
            </button>
            <button
              className="roundbtn roundbtn--sm"
              onClick={() => scrollBy(1)}
              aria-label="Siguiente"
            >
              <IconChevron width={16} height={16} />
            </button>
          </div>
        }
      />

      <div className="rail" ref={railRef}>
        {featuredMatches.map((match) => (
          <Reveal className="mcard" key={match.id}>
            <div className="mcard__top">
              <span className="mcard__league">
                <i style={{ background: match.accent }} />
                {match.league[lang]}
              </span>
              <button
                className={`mcard__star ${favs.has(match.id) ? "is-on" : ""}`}
                onClick={() => toggleFav(match.id)}
                aria-label={t("live.fav")}
                aria-pressed={favs.has(match.id)}
              >
                <IconStar width={15} height={15} />
              </button>
            </div>

            <div className="mcard__teams">
              {match.teams.map((team) => (
                <div className="mcard__team" key={team.code}>
                  <Crest team={team} size={38} />
                  <span>{teamName(team, lang)}</span>
                </div>
              ))}
            </div>

            <div className="mcard__meta">
              <span className="mcard__time">{match.time}</span>
              <span className="mcard__day">
                {day === "today" ? t("featured.today") : t("featured.tomorrow")}
              </span>
            </div>

            <div className="mcard__odds">
              {match.odds.map((price, i) => {
                const id = `${match.id}-${i}`;
                return (
                  <button
                    key={id}
                    className={`odd odd--card ${isSelected(id) ? "is-on" : ""}`}
                    onClick={() =>
                      toggleItem({
                        id,
                        match: `${teamName(match.teams[0], lang)} — ${teamName(
                          match.teams[1],
                          lang
                        )}`,
                        market: `${t("live.market")} · ${match.labels[i]}`,
                        odds: price,
                      })
                    }
                    aria-pressed={isSelected(id)}
                  >
                    <span className="odd__label">{match.labels[i]}</span>
                    <span className="odd__price">{price.toFixed(2)}</span>
                  </button>
                );
              })}
            </div>

            <span className="mcard__glow" aria-hidden="true" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
