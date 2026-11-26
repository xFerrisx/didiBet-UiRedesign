import { useEffect, useRef, useState } from "react";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ---------- scroll reveal ---------- */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div", style, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- count-up numbers ---------- */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1200,
  className = "",
  locale = "es-CO",
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);
  const current = useRef(0);

  const animate = (to, from) => {
    if (reduced()) {
      current.current = to;
      setDisplay(to);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = from + (to - from) * eased;
      current.current = next;
      setDisplay(next);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            animate(value, 0);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!started.current) return;
    let cancel;
    if (value !== current.current) cancel = animate(value, current.current);
    return () => cancel && cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const formatted = display.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ---------- team crest ---------- */
export function Crest({ team, size = 28 }) {
  return (
    <span
      className="crest"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(150deg, ${team.c1}, ${team.c2})`,
        fontSize: Math.max(8, size * 0.3),
      }}
      aria-hidden="true"
    >
      {team.code}
    </span>
  );
}

/* ---------- market consensus bar ---------- */
export function ProbBar({ values, labels = [], title = "", className = "" }) {
  if (!Array.isArray(values) || !values.length) return null;
  const total = values.reduce((a, b) => a + b, 0) || 1;

  return (
    <div className={`probs ${className}`} title={title} aria-label={title} role="img">
      {values.map((value, i) => {
        const share = Math.round((value / total) * 100);
        return (
          <span
            key={i}
            className={`probs__seg probs__seg--${i}`}
            style={{ width: `${share}%` }}
          >
            <b>{labels[i] ?? ""}</b>
            <em>{share}%</em>
          </span>
        );
      })}
    </div>
  );
}

/* ---------- section header ---------- */
export function SectionHead({ index, title, meta, action }) {
  return (
    <div className="shead">
      <div className="shead__left">
        {index && <span className="shead__num">{index}</span>}
        <h2 className="shead__title">{title}</h2>
        {meta}
      </div>
      {action}
    </div>
  );
}

/* ---------- icons ---------- */
const S = ({ children, ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" width="18" height="18" {...props}>
    {children}
  </svg>
);

export const IconArrow = (p) => (
  <S {...p}><path d="M5 12h14M13 6l6 6-6 6" /></S>
);
export const IconChevron = ({ dir = "right", ...p }) => (
  <S {...p}>
    {dir === "left" ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
  </S>
);
export const IconStar = (p) => (
  <S {...p}><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z" /></S>
);
export const IconSearch = (p) => (
  <S {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></S>
);
export const IconCross = (p) => (
  <S {...p}><path d="M6 6l12 12M18 6L6 18" /></S>
);
export const IconPlus = (p) => (
  <S {...p}><path d="M12 5v14M5 12h14" /></S>
);
export const IconBolt = (p) => (
  <S {...p}><path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13z" /></S>
);
export const IconMenu = (p) => (
  <S {...p}><path d="M4 7h16M4 12h16M4 17h16" /></S>
);
export const IconCheck = (p) => (
  <S {...p}><path d="M5 12.5l4.5 4.5L19 7" /></S>
);
export const IconTicket = (p) => (
  <S {...p}><path d="M4 8.5A2.5 2.5 0 016.5 6h11A2.5 2.5 0 0120 8.5v1a2.5 2.5 0 000 5v1A2.5 2.5 0 0117.5 18h-11A2.5 2.5 0 014 15.5v-1a2.5 2.5 0 000-5z" /></S>
);
export const IconLock = (p) => (
  <S {...p}><rect x="4.5" y="10" width="15" height="10" rx="2.5" /><path d="M8 10V7.5a4 4 0 018 0V10" /></S>
);
export const IconShield = (p) => (
  <S {...p}><path d="M12 3.5l7 2.5v5.5c0 4.2-2.9 7.3-7 9-4.1-1.7-7-4.8-7-9V6z" /></S>
);
export const IconHome = (p) => (
  <S {...p}><path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z" /></S>
);
export const IconGrid = (p) => (
  <S {...p}><rect x="4" y="4" width="7" height="7" rx="1.6" /><rect x="13" y="4" width="7" height="7" rx="1.6" /><rect x="4" y="13" width="7" height="7" rx="1.6" /><rect x="13" y="13" width="7" height="7" rx="1.6" /></S>
);
export const IconGift = (p) => (
  <S {...p}><path d="M4 11h16v9a1 1 0 01-1 1H5a1 1 0 01-1-1z" /><path d="M3 7.5h18V11H3z" /><path d="M12 7.5V21" /><path d="M12 7.5S10.5 3 8 3a2.2 2.2 0 000 4.5zM12 7.5S13.5 3 16 3a2.2 2.2 0 010 4.5z" /></S>
);
export const IconRefresh = (p) => (
  <S {...p}><path d="M20 11a8 8 0 10-2.6 5.9" /><path d="M20 5v6h-6" /></S>
);
