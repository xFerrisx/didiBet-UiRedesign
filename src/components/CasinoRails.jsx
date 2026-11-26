import { useMemo, useRef, useState } from "react";
import { useLang } from "../i18n";
import { casinoGames, casinoTabs, liveCasinoGames } from "../data";
import { IconArrow, IconChevron, IconPlus, Reveal, SectionHead } from "./Bits";

function GameTile({ game, live = false, index = 0 }) {
  return (
    <Reveal
      className={`game ${live ? "game--live" : ""}`}
      delay={index * 35}
      style={{ "--g1": game.g[0], "--g2": game.g[1] }}
    >
      <span className="game__glow" aria-hidden="true" />
      <span className="game__shape" aria-hidden="true" />
      <span className="game__shape game__shape--2" aria-hidden="true" />
      {live ? (
        <span className="game__badge game__badge--live">
          <i className="live-dot" />
          LIVE
        </span>
      ) : (
        game.badge && <span className="game__badge">{game.badge}</span>
      )}
      <span className="game__body">
        <b className="game__name">{game.name}</b>
        <span className="game__provider">{game.provider}</span>
      </span>
      <span className="game__play">
        <IconPlus width={14} height={14} />
      </span>
      <span className="game__shine" aria-hidden="true" />
    </Reveal>
  );
}

export default function CasinoRails() {
  const { t, lang } = useLang();
  const [tab, setTab] = useState("popular");
  const railRef = useRef(null);
  const liveRef = useRef(null);

  const games = useMemo(() => {
    if (tab === "popular") return casinoGames;
    return casinoGames.filter((game) => game.tag === tab);
  }, [tab]);

  const scroll = (ref, dir) =>
    ref.current?.scrollBy({ left: dir * 620, behavior: "smooth" });

  return (
    <>
      <section className="section container" id="casino">
        <SectionHead
          index="06"
          title={t("casino.title")}
          meta={<span className="shead__meta">+11.000 {t("casino.games")}</span>}
          action={
            <div className="shead__action">
              <button
                className="roundbtn roundbtn--sm"
                onClick={() => scroll(railRef, -1)}
                aria-label={t("a11y.prev")}
              >
                <IconChevron dir="left" width={16} height={16} />
              </button>
              <button
                className="roundbtn roundbtn--sm"
                onClick={() => scroll(railRef, 1)}
                aria-label={t("a11y.next")}
              >
                <IconChevron width={16} height={16} />
              </button>
            </div>
          }
        />

        <div className="seg seg--tabs" role="tablist">
          {casinoTabs.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={tab === item.id}
              className={tab === item.id ? "is-on" : ""}
              onClick={() => setTab(item.id)}
            >
              {item[lang]}
            </button>
          ))}
        </div>

        <div className="rail rail--games tabpanel" ref={railRef} key={tab}>
          {games.map((game, i) => (
            <GameTile game={game} key={game.id} index={i} />
          ))}
        </div>
      </section>

      <section className="section container" id="casino-live">
        <SectionHead
          index="07"
          title={t("casino.liveTitle")}
          meta={
            <span className="chip chip--live">
              <i className="live-dot" />
              428
            </span>
          }
          action={
            <div className="shead__action">
              <a className="link" href="#casino-live">
                {t("casino.liveViewAll")}
                <IconArrow width={15} height={15} />
              </a>
              <button
                className="roundbtn roundbtn--sm"
                onClick={() => scroll(liveRef, 1)}
                aria-label={t("a11y.next")}
              >
                <IconChevron width={16} height={16} />
              </button>
            </div>
          }
        />

        <div className="rail rail--livecasino" ref={liveRef}>
          {liveCasinoGames.map((game, i) => (
            <GameTile game={game} live key={game.id} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
