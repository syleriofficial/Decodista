"use client";

import { useEffect, useRef } from "react";
import { connectPsCost, psCost, psPrices, psSample } from "@/lib/ps5-cost";

const defaults = psPrices.US;
const hardwareLabels = ["Digital Edition", "PS5 with drive", "Drive alone"];
const gameLabels = ["Download", "Disc", "Net resale"];
const initial = psCost("US", defaults.hardware, defaults.games);
const presets = [["US","US · 6 games"], ["pair","US · 2 games"], ["UK","UK · custom"]];

function Prices({ number }: { number: number }) {
  const index = number - 1;
  const title = psSample[index]?.[0] ?? "Game " + number;
  return <div className="ps-line-item">
    <label className="ps-inclusion">
      <input type="checkbox" data-include="" aria-label={"Include " + title} defaultChecked autoComplete="off" />
      <span {...{ ["data-ps-row" + index]: "" }}>{title}</span>
    </label>
    <div className="ps-cost-row">
      {gameLabels.map((name,i) => <label key={name}>{name}
        <input aria-label={"Game " + number + " " + name} autoComplete="off"
          type="text" inputMode="decimal" maxLength={11} placeholder={i === 2 ? "0" : "—"}
          defaultValue={defaults.games[index*3+i] ?? ""} />
      </label>)}
    </div>
  </div>;
}

function CostChart() {
  return <figure className="ps-chart" data-chart="" aria-label="Cumulative cost by year">
    <div className="ps-cost-line"><strong>Three years of costs</strong><span>Running totals</span></div>
    {initial.timeline.map((row, i) => <div className="ps-year" key={i} data-year="">
      <div className="ps-year-head"><strong>Year {i+1}</strong><b data-label="lead">{row.lead}</b></div>
      {(["digital","disc"] as const).map(key => {
        const bar = key === "disc" ? "discBar" : "digitalBar";
        return <div className="ps-plot" key={key}>
          <span>{key === "disc" ? "With drive" : "Digital"}</span>
          <div className="ps-track" aria-hidden="true"><div data-bar={bar} style={{width: row[bar] + "%"}} /></div>
          <b data-label={key}>{row[key]}</b>
        </div>;
      })}
    </div>)}
    <figcaption>Totals include the console once. All bars start at zero. The six-game example adds two per year at fixed January 2, 2027 prices.</figcaption>
  </figure>;
}

export function PsCalculator() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) return connectPsCost(ref.current); }, []);
  return <div ref={ref} className="ps-cost" data-ps-tool="">
    <div className="ps-cost-line"><strong>Compare your costs</strong><span>Prices in <b data-ps-unit="">$</b></span></div>
    <div className="ps-presets">
      {presets.map(([key,label]) => <button type="button" key={key} data-preset={key} aria-pressed={key === "US"}>{label}</button>)}
    </div>
    <p>Presets replace your entries. The UK option starts with blank game prices.</p>
    <label className="ps-inclusion ps-quick">
      <input type="checkbox" data-quick="" defaultChecked autoComplete="off" />
      <span>Include Rift Apart in the total</span>
    </label>
    <CostChart />
    <details className="ps-editor"><summary>Edit console and game prices</summary>
    <div className="ps-devices">
      {hardwareLabels.map((name,i) => <label key={name}>{name}
        <input autoComplete="off" type="text" inputMode="decimal" defaultValue={defaults.hardware[i]} placeholder={i === 2 ? "Optional" : "—"} maxLength={11} />
      </label>)}
    </div>
    <div className="ps-cost-line ps-list"><strong>Your games</strong><button type="button" data-clear="">Clear games</button></div>
    <p>Enter amounts without commas. Use 0 for a disc you have. Leave the disc price blank if you can only download the game. Net resale is what you keep after fees.</p>
    {[1,2,3].map(year => <div className="ps-fields" key={year}>
      <strong>Year {year}</strong>
      <Prices number={year*2-1} />
      <Prices number={year*2} />
    </div>)}
    <details className="ps-extra"><summary>Two more games in year 3</summary><Prices number={7} /><Prices number={8} /></details>
    </details>
    <div className="ps-total" role="status" aria-atomic="true">
      <strong data-ps-title="">{initial.title}</strong>
      <div className="ps-totals">
        <span>Digital Edition<b data-ps-digital="">{initial.digital}</b></span>
        <span>PS5 with drive<b data-ps-disc="">{initial.disc}</b></span>
      </div>
      <div data-ps-note="">{initial.note}</div>
    </div>
    <p data-ps-later="">{initial.later}</p>
    <p>The disc console gets the cheaper format for each game. Checked rows count even when collapsed. This calculation stays on your device.</p>
    <noscript>Enable JavaScript to update the totals or use the calculation below.</noscript>
  </div>;
}
