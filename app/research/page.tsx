import type { Metadata } from "next";
import Link from "next/link";
import styles from "./research.module.css";

export const metadata: Metadata = {
  title: "Research observatory | Stability 3000",
  description: "Evidence, design hypotheses and experiments for maintaining the ecological background of civilization.",
};

const boundaries = [
  ["Climate change", "Breached"],
  ["Biosphere integrity", "Breached"],
  ["Land-system change", "Breached"],
  ["Freshwater change", "Breached"],
  ["Nitrogen and phosphorus cycles", "Breached"],
  ["Ocean acidification", "Breached"],
  ["Novel entities / pollution", "Breached"],
  ["Stratospheric ozone", "Within boundary"],
  ["Atmospheric aerosol loading", "Within global boundary"],
];

const cases = [
  {name:"01 / Restore a drained peatland", hypothesis:"Restoring hydrology can recover habitat and reduce long-term carbon loss.", test:"Compare water levels, native vegetation, greenhouse gas fluxes and downstream effects with a suitable baseline over multiple seasons.", risk:"Methane may rise after rewetting; land use, livelihoods and hydrological impacts require local assessment and participation.", gate:"Do not claim success from hectares treated alone. Assess ecological function and long-term stewardship."},
  {name:"02 / Make electronics last longer", hypothesis:"Repairable, durable products can increase useful service without equivalent growth in virgin material demand.", test:"Track years of service, repair rates, virgin material inputs, energy use and total sales across the product life cycle.", risk:"Lower cost or higher demand can offset savings. Avoid assuming that recycling makes unlimited production harmless.", gate:"Total lifecycle pressure must decline in absolute terms, not only per device."},
  {name:"03 / Observe a forest without controlling it", hypothesis:"Passive acoustic sensing and remote observation can support conservation while minimizing disturbance.", test:"Compare detections with field surveys and monitor habitat condition, false positives and operational footprint.", risk:"Sensitive species locations, surveillance of communities and equipment disturbance can create new harms.", gate:"Collect only necessary data, respect local consent and leave space for non-intervention."},
  {name:"04 / Protect a connected habitat network", hypothesis:"Connected, representative habitats can support species movement and ecological resilience better than isolated area targets alone.", test:"Track habitat integrity, connectivity, species trends and governance outcomes across the landscape.", risk:"Conservation must not dispossess Indigenous peoples or local communities; a designation alone may change little on the ground.", gate:"Rights-respecting governance and demonstrated ecological outcomes are required."},
];

const sources = [
  ["Planetary Health Check 2026", "PIK / September 2026", "A dated assessment of Earth-system pressure. Seven of nine boundaries are transgressed; this is not a numerical prediction of collapse.", "https://www.planetaryhealthcheck.org/2026-planetary-health-check-launched-at-new-york-climate-week/"],
  ["Planetary boundaries framework", "Stockholm Resilience Centre", "Interdependent ecological guardrails for human development; local implementation requires additional evidence.", "https://www.stockholmresilience.org/research/planetary-boundaries.html"],
  ["Global Biodiversity Framework", "Convention on Biological Diversity / 2022", "Targets 2 and 3 distinguish restoration of degraded ecosystems from effective, representative and equitably governed conservation.", "https://www.cbd.int/gbf/targets"],
  ["Nexus Assessment", "IPBES / 2024", "Connects biodiversity, water, food and health rather than treating them as independent policy problems.", "https://www.ipbes.net/nexus-assessment"],
  ["Values Assessment", "IPBES / 2022", "Grounds the recognition of diverse values of nature, beyond a single price or instrumental measure.", "https://www.ipbes.net/values-assessment"],
  ["Global Resources Outlook 2024", "UNEP / International Resource Panel", "Documents rising resource pressure and pathways toward more sustainable resource use. Efficiency alone is not proof of absolute decoupling.", "https://www.unep.org/en/publications/report/global-resources-outlook-2024"],
];

export default function Research() {
  return (
    <main className={styles.page}>
      <header className={"shell " + styles.header}>
        <Link href="/">S3K / STABILITY 3000</Link>
        <a href="#sources">SOURCE LIBRARY ↓</a>
      </header>
      <section className={"shell " + styles.hero}>
        <p className="kicker">RESEARCH OBSERVATORY / 001 / DECEMBER 2026</p>
        <h1>Measure the background.<br />Protect the living.</h1>
        <p className={styles.lead}>A thousand-year vision needs evidence today. We study the conditions under which human capability can increase without degrading the living world that sustains it.</p>
      </section>
      <section className={styles.band} id="boundaries">
        <div className="shell">
          <p className="kicker">01 / DATED SCIENTIFIC SNAPSHOT</p>
          <h2>7 / 9</h2>
          <p>Seven planetary boundaries were assessed as transgressed in the September 2026 Planetary Health Check. The nine processes interact; they are not interchangeable scores. This is a published global assessment, not live telemetry.</p>
          <div className={styles.metrics}>
            {boundaries.map(([name,status], i) => <article className={styles.metric} key={name}><span>0{i+1}</span><strong>{name}</strong><span className={status.startsWith("Within") ? styles.inside : undefined}>{status}</span></article>)}
          </div>
          <p><a href={sources[0][3]}>Read the dated primary assessment ↗</a></p>
        </div>
      </section>
      <section className={"shell " + styles.block}>
        <p className="kicker">02 / THE RESEARCH METHOD</p>
        <h2>Three different kinds of statement.</h2>
        <div className={styles.grid}>
          <article className={styles.card}><span className={styles.small}>Evidence</span><h3>What is happening?</h3><p>Measured observations, documented assessments and uncertainty. Cite the source, date, scale and method.</p></article>
          <article className={styles.card}><span className={styles.small}>Hypothesis</span><h3>What might work?</h3><p>A claim about a proposed technology or institution that can be tested, challenged or abandoned.</p></article>
          <article className={styles.card}><span className={styles.small}>Speculation</span><h3>What could exist?</h3><p>Possible futures for 2100 and 3000. Not a forecast or an excuse to delay protection today.</p></article>
        </div>
      </section>
      <section className={"shell " + styles.block}>
        <p className="kicker">03 / WHAT COUNTS AS GROWTH?</p>
        <h2>Expand capability. Reduce pressure.</h2>
        <p className={styles.lead}>Growth in knowledge, health, creative freedom and useful services is not the same as growth in extraction. The project does not assume that indefinite material expansion is possible.</p>
        <div className={styles.grid}>
          <article className={styles.card}><h3>Absolute, not relative</h3><p>Track total material footprint, emissions, water use and habitat pressure, alongside efficiency per unit. Include imports and displaced impacts.</p></article>
          <article className={styles.card}><h3>Multiple constraints</h3><p>A carbon saving does not automatically justify biodiversity loss. Evaluate separate ecological guardrails, distributional effects and irreversible damage.</p></article>
          <article className={styles.card}><h3>More than utility</h3><p>Nature matters beyond its contribution to humans. Respect intrinsic and relational values, cultural knowledge and ecological autonomy.</p></article>
        </div>
      </section>
      <section className={"shell " + styles.block + " " + styles.cases} id="lab">
        <p className="kicker">04 / INTERVENTION LAB</p>
        <h2>What would count as success?</h2>
        <p>Four proposed research scenarios, not completed projects. Open each to examine the hypothesis, test, risks and decision gate.</p>
        {cases.map(c => <details key={c.name}><summary>{c.name}</summary><dl><dt>Hypothesis</dt><dd>{c.hypothesis}</dd><dt>Test</dt><dd>{c.test}</dd><dt>Risks</dt><dd>{c.risk}</dd><dt>Decision gate</dt><dd>{c.gate}</dd></dl></details>)}
      </section>
      <section className={"shell " + styles.block}>
        <p className="kicker">05 / COUNTERARGUMENTS</p>
        <h2>A stable background is not a static planet.</h2>
        <div className={styles.grid}>
          <article className={styles.card}><h3>Nature changes.</h3><p>Preserve resilience, diversity and ecological processes, not a frozen landscape or a single historic baseline.</p></article>
          <article className={styles.card}><h3>Technology can increase demand.</h3><p>Rebound effects and shifted extraction may erase apparent gains. Technological optimism is a hypothesis, not evidence.</p></article>
          <article className={styles.card}><h3>Who decides?</h3><p>No technical model replaces legitimate governance, local knowledge, Indigenous rights or accountability to future generations.</p></article>
        </div>
      </section>
      <section className={"shell " + styles.block} id="delegated-stewardship">
        <p className="kicker">CONNECTED RESEARCH / PROXY SOCIETY</p>
        <h2>Can conservation commitments survive delegation?</h2>
        <p className={styles.lead}>The living background and the social background depend on one another. A conservation mandate needs legitimate authority, review dates, ecological guardrails, evidence, revocation and an accountable human handoff.</p>
        <p>Our shared research proposition tests how AI agents might preserve commitments across institutional turnover, while avoiding overreach, new ecological pressure and false claims to represent nature. This is a proposed research program, not a deployed conservation system.</p>
        <p><a style={{textDecoration:"underline"}} href="https://www.proxysociety.org/research/ecological-stewardship">Read Delegated Ecological Stewardship ↗</a></p>
      </section>
      <section className={"shell " + styles.block} id="sources">
        <p className="kicker">06 / SOURCE LIBRARY</p>
        <h2>Intellectual foundations.</h2>
        {sources.map(([title,origin,note,url]) => <article key={title} className={styles.source}><div><span className={styles.small}>{origin}</span><h3><a href={url} target="_blank" rel="noreferrer">{title} ↗</a></h3></div><p>{note}</p></article>)}
      </section>
      <footer className={"shell " + styles.footer}><Link href="/">← Back to the manifesto</Link><span>WORKING DRAFT / 2026-12-07</span><a href="https://github.com/krishaamer/stability3000">GitHub ↗</a></footer>
    </main>
  );
}
