import Image from "next/image";
import Reveal from "./Reveal";
import { getContent, type Lang } from "@/content";
import { blurFor } from "@/content/blur";
import Parallax from "./Parallax";
import CountUp from "./CountUp";
import ZoomImage from "./ZoomImage";

type P = { lang?: Lang };

/** Four headline facts: bedrooms, starting price, payment plan, handover. */
export function KeyFacts({ lang = "en" }: P) {
  const { equinox } = getContent(lang).site;
  return (
    <div className="keyfacts">
      {equinox.keyFacts.map((f, i) => (
        <Reveal key={f.label} delay={i * 0.08}>
          <div className="keyfacts__item">
            <b>{f.value}</b>
            <span>{f.label}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** One card per typology: a large floor plan (click to enlarge) with the key facts and room sizes below. */
export function Typologies({ lang = "en" }: P) {
  const { site, t } = getContent(lang);
  const { equinox } = site;
  const r = t.residences;
  return (
    <div className="units">
      {equinox.units.map((u, i) => (
        <Reveal key={u.name} delay={i * 0.1}>
          <article className="unit">
            <figure className="unit__plan">
              <ZoomImage src={u.plan.src} alt={u.plan.alt} sizes="(min-width: 1200px) 1180px, 100vw" />
            </figure>
            <div className="unit__body">
              <div className="unit__title">
                <p className="kicker">{u.type}</p>
                <h3>{u.name}</h3>
                <p className="unit__views">{u.views}</p>
              </div>
              <dl className="unit__facts">
                <div><dt>{r.avgGsa}</dt><dd>{u.avgGsa} {r.sqm}</dd></div>
                <div><dt>{r.startingPrice}</dt><dd>{r.price(u.from)}</dd></div>
                <div><dt>{r.levels}</dt><dd>{u.levels.replace(/^(Levels|الطوابق)\s*/, "")}</dd></div>
              </dl>
              <details className="unit__rooms">
                <summary>{r.roomSizes}</summary>
                <ul>
                  {u.rooms.map(([room, size]) => (
                    <li key={room}><span>{room}</span><span>{size}</span></li>
                  ))}
                </ul>
                <p className="note">{r.planNote(u.planGsa)}</p>
              </details>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/** Large interior renders: one parallax hero image over a row of three. */
export function Interiors({ lang = "en" }: P) {
  const { rooms } = getContent(lang).t.residences;
  const big = { src: "/images/eq-living.jpg", ...rooms.living };
  const row = [
    { src: "/images/eq-dining.jpg", ...rooms.dining },
    { src: "/images/eq-bedroom.jpg", ...rooms.bedroom },
    { src: "/images/eq-bathroom.jpg", ...rooms.bathroom },
  ];
  return (
    <div className="inter">
      <Reveal className="wipe">
        <figure className="inter__hero">
          <Parallax strength={70}>
            <Image src={big.src} alt={big.alt} fill quality={75} sizes="(min-width: 1200px) 1180px, 100vw" placeholder="blur" blurDataURL={blurFor(big.src)} />
          </Parallax>
          <figcaption>{big.caption}</figcaption>
        </figure>
      </Reveal>
      <div className="inter__row">
        {row.map((r, i) => (
          <Reveal key={r.src} className="wipe" delay={i * 0.12}>
            <figure className="inter__item">
              <Image src={r.src} alt={r.alt} fill quality={75} sizes="(min-width: 900px) 390px, 100vw" placeholder="blur" blurDataURL={blurFor(r.src)} />
              <figcaption>{r.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/** Milestone table for the 40/60 payment plan. */
export function PaymentPlan({ lang = "en" }: P) {
  const { site, t } = getContent(lang);
  const r2 = t.residences;
  const { rows, note } = site.equinox.paymentPlan;
  const last = rows.length - 1;
  return (
    <div className="pay">
      <div className="paybar" role="img" aria-label={r2.payAria}>
        {rows.map((r, i) => (
          <div key={r.milestone} className={`paybar__seg ${i === last ? "paybar__seg--final" : ""}`} style={{ flexGrow: parseFloat(r.pct) }}>
            <span>{r.pct}</span>
          </div>
        ))}
      </div>
      <p className="paybar__legend"><span>{r2.payBefore}</span><span>{r2.payAt}</span></p>
      <table>
        <thead>
          <tr><th scope="col">{r2.payHeads[0]}</th><th scope="col">{r2.payHeads[1]}</th><th scope="col">{r2.payHeads[2]}</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.milestone} className={i === last ? "pay__total" : undefined}>
              <th scope="row">{r.milestone}</th>
              <td>{r.pct}</td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{note}</p>
    </div>
  );
}

/** Drive times from AlMarkaz ADGM. */
export function Distances({ lang = "en" }: P) {
  const { equinox } = getContent(lang).site;
  return (
    <div className="dist">
      {equinox.distances.map((d, i) => (
        <Reveal key={d.place} delay={i * 0.08}>
          <div className="dist__item">
            <b><CountUp value={d.time} /></b>
            <span>{d.place}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
