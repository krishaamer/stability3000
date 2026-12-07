"use client";

import { useMemo, useState } from "react";

const clamp = (n: number) => Math.max(0, Math.min(100, n));

export default function StabilityConsole() {
  const [restoration, setRestoration] = useState(68);
  const [extraction, setExtraction] = useState(34);
  const [circularity, setCircularity] = useState(61);

  const score = useMemo(
    () => Math.round(clamp(restoration * 0.42 + (100 - extraction) * 0.33 + circularity * 0.25)),
    [restoration, extraction, circularity]
  );

  const state = score >= 75 ? "REGENERATIVE" : score >= 58 ? "STABLE" : score >= 42 ? "FRAGILE" : "UNSTABLE";

  return (
    <div className="console" aria-label="Interactive stability model">
      <div className="console-head">
        <span>ILLUSTRATIVE TOY MODEL / NOT MEASURED DATA</span>
        <span className="console-live"><i /> SYSTEM ONLINE</span>
      </div>

      <div className="console-score">
        <div>
          <small>ILLUSTRATIVE STABILITY INDEX</small>
          <strong>{score.toString().padStart(2, "0")}</strong>
        </div>
        <div className={`state state-${state.toLowerCase()}`}>{state}</div>
      </div>

      <div className="controls">
        <label>
          <span><b>Restoration capacity</b><em>{restoration}%</em></span>
          <input type="range" min="0" max="100" value={restoration} onChange={(e) => setRestoration(Number(e.target.value))} />
        </label>
        <label>
          <span><b>Extraction pressure</b><em>{extraction}%</em></span>
          <input type="range" min="0" max="100" value={extraction} onChange={(e) => setExtraction(Number(e.target.value))} />
        </label>
        <label>
          <span><b>Material circularity</b><em>{circularity}%</em></span>
          <input type="range" min="0" max="100" value={circularity} onChange={(e) => setCircularity(Number(e.target.value))} />
        </label>
      </div>

      <p className="console-note">
        This is a conceptual demonstration, not an ecological assessment. Slider values and weights (42%, 33%, 25%) are invented for illustration; the thresholds are arbitrary. Real ecological limits cannot be offset by a higher score elsewhere. See the research observatory for measured evidence.
      </p>
    </div>
  );
}
