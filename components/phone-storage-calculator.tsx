"use client";

import { useEffect, useRef } from "react";
import { connectStorage, examples, storageEstimate } from "@/lib/phone-storage";

const labels = ["Used now (GB)", "Added each year (GB)", "Years to keep it", "Extra downloads (GB)", "Free space to keep (GB)"];

export function PhoneStorageCalculator() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { if (root.current) return connectStorage(root.current); }, []);
  const initial = storageEstimate(examples.weekend);
  return <div ref={root} data-phone-storage="" className="ip-tool">
    <p className="ip-note">Open Settings → General → iPhone Storage. Enter the space used, including the system. Count temporary downloads only once.</p>
    <div className="ip-presets">
      <button type="button" data-example="weekend">Weekend example</button>
      <button type="button" data-example="travel">Travel example</button>
    </div>
    <div className="ip-fields">
      {labels.map((label, i) => <label key={label}>{label}
        {i === 2 ? <select data-storage-field="" defaultValue={examples.weekend[i]}>
          {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n} {n === 1 ? "year" : "years"}</option>)}
        </select> : <input data-storage-field="" type="text" inputMode="decimal" autoComplete="off" maxLength={7} defaultValue={examples.weekend[i]} />}
      </label>)}
    </div>
    <div className="ip-result" role="status" aria-live="polite" aria-atomic="true">
      <strong data-result-title="">{initial.title}</strong>
      <span data-result-detail="">{initial.detail}</span>
    </div>
    <div aria-hidden="true">
      <div className="ip-scale"><span data-estimate-fill="" style={{ width: initial.percent + "%" }} /></div>
      <div className="ip-scale-labels"><span>0GB</span><span>256GB</span><span>512GB</span></div>
    </div>
    <p className="ip-note">The 20GB buffer is an adjustable example. Updates and system files vary. Your entries stay on this device.</p>
    <noscript>Enable JavaScript for live estimates or use the formula below.</noscript>
  </div>;
}
