import { useRef, useState } from "react";
import { useLang, L } from "../i18n";
import { useBetSlip } from "../betslip";
import { featuredMatches, teamName } from "../data";
import { dayBucket, impliedProbabilities, kickoffTime, useSportsFeed } from "../api/sports";
import { Crest, IconChevron, IconStar, ProbBar, Reveal, SectionHead } from "./Bits";

export default function Featured() {
  const { t, lang } = useLang();
  const { toggleItem, isSelected } = useBetSlip();
  const feed = useSportsFeed();
  const railRef = useRef(null);
  const [favs, setFavs] = useState(() => new Set());
  const [day, setDay] = useState("today");

  const demo = feed.status === "error";
  const matches = demo
    ? featuredMatches.filter((match) => match.day === day)
    : feed.upcoming.filter((match) => dayBucket(match.start) === day).slice(0, 10);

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
        meta={demo ? <span className="chip chip--src is-demo">{t("live.demo")}</span> : null}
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
              aria-label={t("a11y.prev")}
            >
              <IconChevron dir="left" width={16} height={16} />
            </button>
            <button
              className="roundbtn roundbtn--sm"
              onClick={() => scrollBy(1)}
              aria-label={t("a11y.next")}
            >
              <IconChevron width={16} height={16} />
            </button>
          </div>
        }
      />

      {matches.length === 0 ? (
        <p className="feed-empty">{feed.status === "loading" ? t("live.loading") : t("featured.empty")}</p>
      ) : (
        <div className="rail tabpanel" ref={railRef} key={day}>
          {matches.map((match) => {
            const probs = match.probs || impliedProbabilities(match.odds);
            const time = match.time || kickoffTime(match.start, lang);

            return (
              <Reveal className="mcard" key={match.id}>
                <div className="mcard__top">
                  <span className="mcard__league">
                    <i style={{ background: match.accent || "#FF6A00" }} />
                    {L(match.league, lang)}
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
                  {match.teams.map((team, i) => (
                    <div className="mcard__team" key={`${match.id}-${team.code}-${i}`}>
                      <Crest team={team} size={38} />
                      <span>{teamName(team, lang)}</span>
                    </div>
                  ))}
                </div>

                <div className="mcard__meta">
                  <span className="mcard__time">{time}</span>
                  <span className="mcard__day">
                    {day === "today" ? t("featured.today") : t("featured.tomorrow")}
                  </span>
                </div>

                <ProbBar values={probs} labels={match.labels || ["1", "X", "2"]} title={t("live.consensus")} className="probs--card" />

                {match.odds && (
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
                              match: `${teamName(match.teams[0], lang)} — ${teamName(match.teams[1], lang)}`,
                              market: `${t("live.market")} · ${(match.labels || ["1", "X", "2"])[i]}`,
                              odds: price,
                            })
                          }
                          aria-pressed={isSelected(id)}
                        >
                          <span className="odd__label">{(match.labels || ["1", "X", "2"])[i]}</span>
                          <span className="odd__price">{price.toFixed(2)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <span className="mcard__glow" aria-hidden="true" />
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
