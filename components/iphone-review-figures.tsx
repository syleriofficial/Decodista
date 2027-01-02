import { ResponsiveImage } from "@/components/responsive-image";
import { PhoneStorageCalculator } from "@/components/phone-storage-calculator";

const models = [
  { name: "iPhone 17", file: "iphone-17-rear", alt: "Two rear cameras stacked vertically on a lavender iPhone 17",
    author: "AzureSaturn", source: "https://commons.wikimedia.org/wiki/File:IPhone_17_(Lavender)_-_Backside.jpg",
    license: "CC0 1.0", terms: "https://creativecommons.org/publicdomain/zero/1.0/" },
  { name: "iPhone 17e", file: "iphone-17e-rear", alt: "A single rear camera on a pale pink iPhone 17e",
    author: "茅野ふたば", source: "https://commons.wikimedia.org/wiki/File:IPhone_17e_backside.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" },
];
const differences = [
  ["Screen", "6.3-inch OLED, up to 120Hz", "6.1-inch OLED, 60Hz"],
  ["Rear cameras", "48MP main + 48MP ultra-wide with macro", "48MP main"],
  ["Front camera", "18MP Center Stage", "12MP TrueDepth"],
  ["Weight", "177g", "169g"],
  ["MagSafe charging", "Up to 25W", "Up to 15W"],
  ["Apple video rating", "Up to 30 hours", "Up to 26 hours"],
];

function PhoneComparison() {
  return <figure className="ip-specs">
    <div className="ip-pair">
      {models.map(model => <div key={model.file}>
        <div className="ip-photo"><ResponsiveImage src={"/images/editorial/" + model.file + ".webp"} alt={model.alt} sizes="(max-width: 760px) 43vw, 330px" /></div>
        <strong>{model.name}</strong>
        <div className="ip-credit"><a href={model.source}>{model.author}</a> · <a href={model.terms}>{model.license}</a></div>
      </div>)}
    </div>
    <dl>{differences.map(([feature, left, right]) => <div key={feature}>
      <dt>{feature}</dt><dd><span className="ip-sr">iPhone 17 — </span>{left}</dd><dd><span className="ip-sr">iPhone 17e — </span>{right}</dd>
    </div>)}</dl>
    <figcaption>Photos from Wikimedia Commons, resized and converted to WebP. The 17e photo retains its CC BY-SA 4.0 license. Photos are shown at different scales. Charging peaks require compatible equipment.</figcaption>
  </figure>;
}

// Independent tests use a single 0–18 hour scale. Manufacturer claims stay separate.
const battery = [
  { activity: "Web browsing", minutes: [1007,930] },
  { activity: "Video", minutes: [439,547] },
  { activity: "Gaming", minutes: [552,678] },
];
function BatteryChart() {
  return <figure className="ip-battery" aria-label="Battery runtime by task">
    <div className="ip-cap"><strong>Battery runtime</strong><span>Longer is better</span></div>
    {battery.map(({activity, minutes}) => <div key={activity} className="ip-test">
      <strong>{activity}</strong>
      {minutes.map((n, i) => <div key={models[i].name} className="ip-row">
        <span>{models[i].name}</span>
        <div aria-hidden="true"><span style={{ width: (n / 1080 * 100) + "%" }} /></div>
        <b>{Math.floor(n/60)}h {String(n%60).padStart(2, "0")}m</b>
      </div>)}
    </div>)}
    <figcaption>Each bar runs from zero on the same 18-hour scale. Measurements from <a href="https://www.phonearena.com/reviews/apple-iphone-17e-vs-17_id7842">PhoneArena’s comparison</a>, March 26, 2026. Chart by DECODISTA.</figcaption>
  </figure>;
}

export function iphoneReviewFigures() {
  return {
    "phones-side-by-side": <PhoneComparison />,
    "storage-calculator": <PhoneStorageCalculator />,
    "battery-tests": <BatteryChart />,
  };
}
