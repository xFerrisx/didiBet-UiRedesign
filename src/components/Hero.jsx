import { useEffect, useState } from "react";
import { useLang } from "../i18n";
import { heroSlides, trustItems } from "../data";
import { IconArrow, IconBolt, IconChevron, IconLock, IconShield } from "./Bits";

const pad = (n) => String(n).padStart(2, "0");
const art = `${import.meta.env.BASE_URL}hero.jpg`;

function timeLeft() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const diff = Math.max(0, Math.floor((end - now) / 1000));
  return {
    h: pad(Math.floor(diff / 3600)),
    m: pad(Math.floor((diff % 3600) / 60)),
    s: pad(diff % 60),
  };
}

const trustIcons = [IconShield, IconLock, IconBolt];

export default function Hero() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(timeLeft);

  useEffect(() => {
    const id = setInterval(() => setLeft(timeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      8200
    );
    return () => clearInterval(id);
  }, [index]);

  const go = (dir) =>
    setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length);
  const slide = heroSlides[index];

  return (
    <section className="hero container" id="top">
      <div className="hero__card">
        <img className="hero__art" src={art} alt="" aria-hidden="true" />
        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__copy" key={index}>
          <span className="kicker">
            <IconBolt width={13} height={13} />
            {slide.kicker[lang]}
          </span>
          <h1 className="hero__title">
            {slide.title[lang]}
            <em>{slide.amount[lang]}</em>
          </h1>
          <p className="hero__sub">{slide.sub[lang]}</p>

          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#promos">
              {slide.cta[lang]}
              <IconArrow width={17} height={17} />
            </a>
            <a className="btn btn--ghost" href="#promos">
              {slide.cta2[lang]}
            </a>
          </div>

          <div className="hero__timer">
            <span className="hero__timer-label">{t("hero.endsIn")}</span>
            <div className="clock">
              <b>{left.h}</b>
              <i>:</i>
              <b>{left.m}</b>
              <i>:</i>
              <b>{left.s}</b>
            </div>
          </div>
        </div>

        <div className="hero__nav">
          <button className="roundbtn" onClick={() => go(-1)} aria-label={t("a11y.prev")}>
            <IconChevron dir="left" />
          </button>
          <div className="hero__dots">
            {heroSlides.map((s, i) => (
              <button
                key={s.amount.es}
                className={`dot ${i === index ? "is-on" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button className="roundbtn" onClick={() => go(1)} aria-label={t("a11y.next")}>
            <IconChevron />
          </button>
        </div>
      </div>

      <ul className="trust">
        {trustItems.map((key, i) => {
          const Icon = trustIcons[i];
          return (
            <li key={key}>
              <span className="trust__icon">
                <Icon width={15} height={15} />
              </span>
              {t(key)}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
