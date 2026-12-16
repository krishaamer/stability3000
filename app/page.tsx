import VisitAnalytics from "./components/VisitAnalytics";
import Link from "next/link";
import StabilityConsole from "./components/StabilityConsole";

const principles = [
  ["01", "Nature is infrastructure", "Forests, oceans, soil, wetlands and species are not scenery around civilization. They are part of its operating system."],
  ["02", "Growth needs slack", "A system with zero ecological margin cannot absorb shocks, experiments or mistakes. Stability creates room to try things."],
  ["03", "Automate repair", "Test sensing, robotics, biotechnology and computation where they can support ecological restoration without creating new harms."],
  ["04", "Decouple capability from extraction", "More intelligence, mobility, health and abundance should require less new material throughput, not more."],
  ["05", "Keep some places unoptimized", "Wildness has value partly because it is not fully instrumented, monetized or subordinated to a human objective function."],
  ["06", "Think past the quarter", "A civilization able to plan chips ten years ahead can learn to plan watersheds, forests and coastlines hundreds of years ahead."],
];

const layers = [
  { n: "A", name: "BIOSPHERE", text: "Living systems retain diversity, redundancy and room to regenerate." },
  { n: "B", name: "CLIMATE", text: "Energy and material systems operate inside a predictable physical envelope." },
  { n: "C", name: "MATERIALS", text: "Waste becomes feedstock. Scarcity is reduced by circulation, substitution and precision." },
  { n: "D", name: "CIVILIZATION", text: "Human capability can keep compounding because the layers below it remain intact." },
];

const horizons = [
  ["2026 → 2035", "SEE THE SYSTEM", "Measure ecosystems continuously. Make ecological state legible enough to act on without reducing nature to one score."],
  ["2035 → 2100", "REVERSE THE LOAD", "Move energy, food, cities and industry toward systems whose default direction is restoration instead of depletion."],
  ["2100 → 3000", "PRESERVE THE BACKGROUND", "Build institutions and machines capable of maintaining ecological continuity across generations that will never meet each other."],
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="Stability 3000 home">
          <span className="brand-glyph">S3K</span>
          <span>STABILITY 3000</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#thesis">Thesis</a>
          <a href="#system">System</a>
          <a href="#principles">Protocol</a>
          <a href="#horizon">3000</a>
          <Link href="/research">Research</Link>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-meta">
          <span><i /> LONG-HORIZON CIVILIZATION PROJECT</span>
          <span>EARTH / 59°N → 90°S</span>
        </div>

        <h1>
          GROWTH NEEDS
          <span>A STABLE</span>
          BACKGROUND.
        </h1>

        <div className="hero-bottom">
          <p>
            Stability 3000 is a technoutopian vision for preserving nature as the <em>taustsüsteem</em> of civilization: the stable background that lets everything else evolve.
          </p>
          <div className="hero-index">
            <span>TIME HORIZON</span>
            <strong>+974</strong>
            <small>YEARS TO 3000</small>
          </div>
        </div>

        <div className="earthline" aria-hidden="true">
          <div className="orb"><span>biosphere</span></div>
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <span className="coord c1">58.5953° N</span>
          <span className="coord c2">24.0134° E</span>
          <span className="coord c3">STATUS / ALIVE</span>
        </div>
      </section>

      <section className="thesis" id="thesis">
        <div className="shell thesis-grid">
          <p className="kicker">00 / CORE THESIS</p>
          <div>
            <h2>The future should not be smaller.</h2>
            <h2 className="ghost">It should be able to grow without eating its own foundation.</h2>
            <p className="thesis-copy">
              Conservation is usually framed as restraint: stop, protect, limit, preserve. Stability 3000 starts somewhere else. A civilization that wants centuries of growth needs forests that still cycle water, oceans that still carry life, soils that still produce, and a climate stable enough for long plans to make sense.
            </p>
            <p className="thesis-copy strong-copy">
              Stability is not the opposite of progress. It is what makes progress compounding instead of self-cancelling. Stability means resilience through change, not a static planet. Nature also has value beyond its utility to civilization.
            </p>
          </div>
        </div>
      </section>

      <section className="section shell taust">
        <div className="taust-word">
          <span>ESTONIAN / CONCEPT 001</span>
          <strong>TAUSTSÜSTEEM</strong>
          <small>/ˈtɑust.sysˌteːm/</small>
        </div>
        <div className="taust-copy">
          <p className="dictionary">background system · context · the stable surrounding structure that lets the foreground make sense</p>
          <p>
            We obsess over the foreground: products, companies, GDP, AI, cities, rockets, medicine. But every foreground depends on a background it did not create. Stability 3000 is about designing that background to remain alive.
          </p>
        </div>
      </section>

      <section className="system section" id="system">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="kicker">01 / THE STACK</p>
              <h2>Civilization is an application running on nature.</h2>
            </div>
            <p>Keep the lower layers resilient and the upper layers can become radically more ambitious.</p>
          </div>

          <div className="stack">
            {layers.map((layer) => (
              <article key={layer.n}>
                <span>{layer.n}</span>
                <strong>{layer.name}</strong>
                <p>{layer.text}</p>
              </article>
            ))}
          </div>

          <StabilityConsole />
          <div className="research-entry">
            <div><p className="kicker">RESEARCH OBSERVATORY / 001</p><h3>What does a stable background actually require?</h3><p>Explore dated scientific evidence, ecological limits and testable conservation interventions. The year 3000 is a vision, not a forecast.</p></div>
            <Link href="/research">Explore the research ↗</Link>
          </div>
        </div>
      </section>

      <section className="section shell" id="principles">
        <div className="section-head protocol-head">
          <div>
            <p className="kicker">02 / OPERATING PROTOCOL</p>
            <h2>Six rules for a civilization that intends to stay.</h2>
          </div>
          <p>Working draft. Designed to be challenged, measured and replaced by better rules.</p>
        </div>
        <div className="principles-grid">
          {principles.map(([number, title, text]) => (
            <article className="principle" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" id="proxy-society">
        <div className="section-head">
          <div><p className="kicker">CONNECTED RESEARCH / PROXY SOCIETY</p><h2>Who maintains the background when we are gone?</h2></div>
          <p>Ecological continuity requires social continuity: institutions, trust, persistent commitments and accountable delegation.</p>
        </div>
        <div className="principles-grid">
          {[
            ["01", "Ecological background", "Stability 3000 asks what living systems need to remain resilient while civilization changes."],
            ["02", "Social background", "Proxy Society asks how human intent, rights and social meaning survive delegation to AI agents and institutions."],
            ["03", "Delegated stewardship", "Together, we ask how commitments to conservation can survive generations without giving machines unlimited authority or claiming to speak for nature."],
          ].map(([n,title,copy])=><article className="principle" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="research-entry"><div><p className="kicker">SHARED RESEARCH PROPOSITION</p><h3>Persist the commitment, not unlimited authority.</h3><p>Explore revocable conservation mandates, evidence provenance, intergenerational handoff and four hypothetical stewardship scenarios.</p></div><a href="https://www.proxysociety.org/research/ecological-stewardship">Read the joint proposition ↗</a></div>
      </section>

      <section className="wild-section">
        <div className="wild-noise" aria-hidden="true" />
        <div className="shell wild-grid">
          <div>
            <p className="kicker">03 / WILDNESS</p>
            <h2>Not everything should become a dashboard.</h2>
          </div>
          <div>
            <p>
              The technoutopian mistake is assuming that better technology means tighter control. A mature technological civilization should be able to use precision to reduce the amount of Earth it needs to dominate.
            </p>
            <p className="wild-callout">More intelligence. Less footprint. More world left alone.</p>
          </div>
        </div>
      </section>

      <section className="section shell horizon" id="horizon">
        <div className="section-head">
          <div>
            <p className="kicker">04 / HORIZON</p>
            <h2>Plan on a timescale longer than a company, government or lifetime.</h2>
          </div>
          <p>Year 3000 is intentionally unreasonable. The point is to force the background into the frame.</p>
        </div>

        <div className="timeline">
          {horizons.map(([years, title, copy]) => (
            <article key={years}>
              <span>{years}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto">
        <div className="shell manifesto-grid">
          <p className="kicker">05 / POSITION</p>
          <div>
            <p className="manifesto-line">We are not trying to return to a world before technology.</p>
            <p className="manifesto-line">We are trying to build technology good enough that nature no longer has to lose for humans to win.</p>
            <p className="manifesto-line dim">Abundance without erosion. Intelligence without total control. Growth with a background.</p>
          </div>
        </div>
      </section>

      <section className="closing shell">
        <span className="closing-code">STABILITY / 3000 / EARTH</span>
        <h2>MAKE THE FUTURE<br />LONG ENOUGH.</h2>
        <div className="closing-row">
          <p>An open long-term project about conservation, technology and the infrastructure of continuity.</p>
          <a href="mailto:hello@stability3000.com">hello@stability3000.com ↗</a>
        </div>
      </section>

      <footer className="site-footer shell">
        <span>© 2026 STABILITY 3000</span>
        <span>LONG HORIZON / WORKING DRAFT</span>
        <a href="https://github.com/krishaamer/stability3000" target="_blank" rel="noreferrer">GITHUB ↗</a>
      </footer>
      <div className="shell"><VisitAnalytics /></div>
    </main>
  );
}
