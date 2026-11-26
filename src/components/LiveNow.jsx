import { useEffect, useState } from "react";
import { useLang, L } from "../i18n";
import { useBetSlip } from "../betslip";
import { featuredMatches, liveMatches, teamName } from "../data";
import { impliedProbabilities, kickoffTime, useSportsFeed } from "../api/sports";
import { Crest, IconArrow, IconRefresh, IconStar, ProbBar, Reveal, SectionHead } from "./Bits";

const FILTERS = ["all", "in", "pre"];

function MatchRow({ row, lang, t, isSelected, toggleItem }) {
  const isLive = row.state === "in";
  const probs = row.probs || impliedProbabilities(row.odds);
  const kickoff = isLive ? row.clock : kickoffTime(row.start, lang);

  return (
    <div className={`live__row ${isLive ? "is-live" : ""}`}>
      <div className="live__meta">
        <span className={`live__clock ${isLive ? "" : "live__clock--pre"}`}>
          {isLive && <i className="live-dot" />}
          {kickoff || t("live.upcoming")}
        </span>
        <span className="live__league">{L(row.league, lang)}</span>
      </div>

      <div className="live__main">
        <div className="live__teams">
          {row.teams.map((team, i) => (
            <div className="live__team" key={`${row.id}-${team.code}-${i}`}>
              <Crest team={team} size={26} />
              <span className="live__team-name">{teamName(team, lang)}</span>
              <b className="live__score">{isLive ? row.score[i] : ""}</b>
            </div>
          ))}
        </div>

        <ProbBar
          values={probs}
          labels={row.labels}
          title={`${t("live.consensus")} · ${t("live.home")} ${t("live.draw")} ${t("live.away")}`}
        />
      </div>

      {row.odds ? (
        <div className={`live__odds live__odds--${row.odds.length}`}>
          {row.odds.map((price, i) => {
            const id = `${row.id}-${i}`;
            return (
              <button
                key={id}
                className={`odd ${isSelected(id) ? "is-on" : ""}`}
                onClick={() =>
                  toggleItem({
                    id,
                    match: `${teamName(row.teams[0], lang)} — ${teamName(row.teams[1], lang)}`,
                    market: `${L(row.market || {}, lang)} · ${row.labels[i]}`,
                    odds: price,
                    live: isLive,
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
      ) : (
        <span className="live__noodds">—</span>
      )}

      <button className="iconbtn live__fav" aria-label={t("live.fav")}>
        <IconStar width={16} height={16} />
      </button>
    </div>
  );
}

export default function LiveNow() {
  const { t, lang } = useLang();
  const { toggleItem, isSelected } = useBetSlip();
  const feed = useSportsFeed();
  const [filter, setFilter] = useState("all");

  const demo = feed.status === "error";
  const live = demo ? liveMatches : feed.live;
  const upcoming = demo ? featuredMatches : feed.upcoming;

  const counts = { all: live.length + upcoming.length, in: live.length, pre: upcoming.length };
  const rows =
    filter === "in" ? live : filter === "pre" ? upcoming : [...live, ...upcoming];

  useEffect(() => {
    if (filter === "in" && !live.length) setFilter("all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live.length]);

  return (
    <section className="section container" id="live">
      <SectionHead
        index="01"
        title={t("live.title")}
        meta={
          <span className={`chip chip--src ${demo ? "is-demo" : ""}`}>
            <i className={demo ? "src-dot" : "live-dot"} />
            {demo ? t("live.demo") : t("live.real")}
          </span>
        }
        action={
          <div className="shead__action">
            <button
              className="roundbtn roundbtn--sm"
              onClick={feed.refresh}
              aria-label={t("live.refresh")}
              title={t("live.refresh")}
            >
              <IconRefresh width={15} height={15} className={feed.status === "refreshing" ? "is-spinning" : ""} />
            </button>
            <a className="link" href="#featured">
              {t("live.viewAll")}
              <IconArrow width={15} height={15} />
            </a>
          </div>
        }
      />

      <div className="pills" role="tablist" aria-label={t("a11y.sportsFilter")}>
        {FILTERS.map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={filter === id}
            className={`pill ${filter === id ? "is-on" : ""}`}
            onClick={() => setFilter(id)}
          >
            {t(`live.filter.${id}`)}
            <em>{counts[id]}</em>
          </button>
        ))}
      </div>

      <Reveal className="live">
        <div className="live__head">
          <span>{t("live.market")}</span>
          <span className="live__head-odds">1 · X · 2</span>
        </div>

        <div className="live__body tabpanel" key={filter}>
          {feed.status === "loading" && <p className="live__empty">{t("live.loading")}</p>}

          {rows.length === 0 && feed.status !== "loading" && (
            <p className="live__empty">{t("live.empty")}</p>
          )}

          {rows.map((row) => (
            <MatchRow
              key={row.id}
              row={row}
              lang={lang}
              t={t}
              isSelected={isSelected}
              toggleItem={toggleItem}
            />
          ))}
        </div>
      </Reveal>

      <p className="feed-note">
        {demo
          ? `${t("live.error")} · ${t("live.demo")}`
          : `${t("live.viewAllData")} · ${t("live.consensus")}`}
      </p>
    </section>
  );
}
