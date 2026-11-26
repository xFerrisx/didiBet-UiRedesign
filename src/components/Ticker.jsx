import { tickerItems } from "../data";

export default function Ticker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__fade ticker__fade--l" />
      <div className="ticker__track">
        {items.map((item, i) => (
          <span className="ticker__item" key={i}>
            <i className="live-dot" />
            <b>{item.home}</b>
            <span className="ticker__score">{item.score}</span>
            <b>{item.away}</b>
            <span className="ticker__min">{item.min}</span>
            <span className={`ticker__odd ${item.up ? "is-up" : "is-down"}`}>
              {item.price}
              <em>{item.up ? "▲" : "▼"}</em>
            </span>
          </span>
        ))}
      </div>
      <div className="ticker__fade ticker__fade--r" />
    </div>
  );
}
