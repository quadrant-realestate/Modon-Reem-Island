import Image from "next/image";
import Reveal from "./Reveal";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";
import Parallax from "./Parallax";
import CountUp from "./CountUp";
import ZoomImage from "./ZoomImage";

const { equinox } = site;

/** Four headline facts: bedrooms, starting price, payment plan, handover. */
export function KeyFacts() {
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
export function Typologies() {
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
                <div><dt>Average GSA</dt><dd>{u.avgGsa} sqm</dd></div>
                <div><dt>Starting price</dt><dd>AED {u.from}</dd></div>
                <div><dt>Levels</dt><dd>{u.levels.replace("Levels ", "")}</dd></div>
              </dl>
              <details className="unit__rooms">
                <summary>Room sizes</summary>
                <ul>
                  {u.rooms.map(([room, size]) => (
                    <li key={room}><span>{room}</span><span>{size}</span></li>
                  ))}
                </ul>
                <p className="note">Plan GSA {u.planGsa} sqm. Floor plans are indicative and subject to change.</p>
              </details>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/** Large interior renders: one parallax hero image over a row of three. */
export function Interiors() {
  const big = { src: "/images/eq-living.jpg", alt: "Residence living room with waterfront views", caption: "Living Room" };
  const row = [
    { src: "/images/eq-dining.jpg", alt: "Residence dining area overlooking the water", caption: "Dining" },
    { src: "/images/eq-bedroom.jpg", alt: "Residence master bedroom", caption: "Bedroom" },
    { src: "/images/eq-bathroom.jpg", alt: "Residence master bathroom with freestanding bath", caption: "Bathroom" },
  ];
  return (
    <div className="inter">
      <Reveal className="wipe">
        <figure className="inter__hero">
          <Parallax strength={70}>
            <Image src={big.src} alt={big.alt} fill quality={85} sizes="(min-width: 1200px) 1180px, 100vw" placeholder="blur" blurDataURL={blurFor(big.src)} />
          </Parallax>
          <figcaption>{big.caption}</figcaption>
        </figure>
      </Reveal>
      <div className="inter__row">
        {row.map((r, i) => (
          <Reveal key={r.src} className="wipe" delay={i * 0.12}>
            <figure className="inter__item">
              <Image src={r.src} alt={r.alt} fill quality={85} sizes="(min-width: 900px) 390px, 100vw" placeholder="blur" blurDataURL={blurFor(r.src)} />
              <figcaption>{r.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/** Milestone table for the 40/60 payment plan. */
export function PaymentPlan() {
  const { rows, note } = equinox.paymentPlan;
  return (
    <div className="pay">
      <div className="paybar" role="img" aria-label="Payment split: 40% before handover in 7 payments, 60% at handover">
        {rows.map((r) => (
          <div key={r.milestone} className={`paybar__seg ${r.milestone === "Handover" ? "paybar__seg--final" : ""}`} style={{ flexGrow: parseFloat(r.pct) }}>
            <span>{r.pct}</span>
          </div>
        ))}
      </div>
      <p className="paybar__legend"><span>Before handover: 40%</span><span>At handover: 60%</span></p>
      <table>
        <thead>
          <tr><th scope="col">Milestone</th><th scope="col">Payment</th><th scope="col">Date</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.milestone} className={r.milestone === "Handover" ? "pay__total" : undefined}>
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
export function Distances() {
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
