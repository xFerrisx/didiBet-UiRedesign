import { useLang } from "../i18n";
import { useBetSlip } from "../betslip";
import { CountUp, IconArrow, IconBolt, IconCross, IconTicket } from "./Bits";

const quickStakes = [10000, 20000, 50000, 100000];

export default function Betslip() {
  const { t } = useLang();
  const {
    items,
    open,
    setOpen,
    stake,
    setStake,
    boost,
    setBoost,
    removeItem,
    effectiveOdds,
    potential,
    clear,
    toast,
    notify,
  } = useBetSlip();

  const place = () => {
    notify(t("slip.toast"));
    clear();
    setOpen(false);
  };

  return (
    <>
      <button
        className={`slip-fab ${open ? "is-hidden" : ""}`}
        onClick={() => setOpen(true)}
        aria-label={t("slip.title")}
      >
        <IconTicket width={17} height={17} />
        <span>{t("slip.title")}</span>
        <b>{items.length}</b>
      </button>

      <div
        className={`scrim ${open ? "is-on" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`slip ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        aria-label={t("slip.title")}
      >
        <header className="slip__head">
          <div>
            <h2>{t("slip.title")}</h2>
            <span>
              {items.length} {t("slip.count")}
            </span>
          </div>
          <button className="iconbtn" onClick={() => setOpen(false)} aria-label={t("a11y.close")}>
            <IconCross />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="slip__empty">
            <span className="slip__empty-icon">
              <IconTicket width={30} height={30} />
            </span>
            <h3>{t("slip.empty")}</h3>
            <p>{t("slip.emptyHint")}</p>
            <button className="btn btn--ghost" onClick={() => setOpen(false)}>
              {t("nav.sports")}
              <IconArrow width={15} height={15} />
            </button>
          </div>
        ) : (
          <>
            <div className="slip__items">
              <div className="slip__type">
                <span className="is-on">
                  {items.length > 1 ? t("slip.multi") : t("slip.single")}
                </span>
                <em>{items.length}×</em>
              </div>

              {items.map((item) => (
                <div className="slip__item" key={item.id}>
                  <div className="slip__item-body">
                    <div className="slip__item-top">
                      {item.live && (
                        <span className="slip__live">
                          <i className="live-dot" />
                          LIVE
                        </span>
                      )}
                      <span className="slip__item-match">{item.match}</span>
                      <button
                        className="slip__remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={t("slip.remove")}
                      >
                        <IconCross width={13} height={13} />
                      </button>
                    </div>
                    <div className="slip__item-market">
                      <span>{item.market}</span>
                      <b>{item.odds.toFixed(2)}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="slip__body">
              <label className="slip__label" htmlFor="stake">
                {t("slip.stake")}
              </label>
              <div className="stake">
                <span className="stake__currency">$</span>
                <input
                  id="stake"
                  inputMode="numeric"
                  value={stake}
                  onChange={(e) =>
                    setStake(Math.max(0, Number(e.target.value.replace(/\D/g, "")) || 0))
                  }
                />
                <span className="stake__demo">{t("slip.demo")}</span>
              </div>

              <div className="stake__quick">
                {quickStakes.map((value) => (
                  <button key={value} onClick={() => setStake(value)}>
                    ${(value / 1000).toFixed(0)}K
                  </button>
                ))}
                <button onClick={() => setStake(1250000)}>MAX</button>
              </div>

              <button
                className={`boost-toggle ${boost ? "is-on" : ""}`}
                onClick={() => setBoost((v) => !v)}
                role="switch"
                aria-checked={boost}
              >
                <span className="boost-toggle__icon">
                  <IconBolt width={14} height={14} />
                </span>
                <span className="boost-toggle__text">
                  {t("slip.boost")}
                  <em>{boost ? t("slip.boosted") : "—"}</em>
                </span>
                <span className="boost-toggle__switch">
                  <i />
                </span>
              </button>

              <div className="slip__sum">
                <div>
                  <span>{t("slip.totalOdds")}</span>
                  <b>{effectiveOdds.toFixed(2)}</b>
                </div>
                <div className="slip__potential">
                  <span>{t("slip.potential")}</span>
                  <b>
                    <CountUp value={potential} prefix="$" duration={650} />
                  </b>
                </div>
              </div>

              <button className="btn btn--primary btn--block" onClick={place}>
                {t("slip.place")}
                <IconArrow width={16} height={16} />
              </button>
              <button className="link link--muted slip__clear" onClick={clear}>
                {t("slip.clear")}
              </button>
            </div>
          </>
        )}
      </aside>

      <div className={`toast ${toast ? "is-on" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}
