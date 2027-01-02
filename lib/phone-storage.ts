export const examples = {
  weekend: ["105", "15", "3", "20", "20"],
  travel: ["175", "20", "3", "35", "20"],
};

// The same pure calculation drives the server render and the browser.
// Integer tenths of a GB avoid rounding a 256.1GB estimate down to 256GB.
export function storageEstimate(values: string[]) {
  const empty = { title: "Check your entries", detail: "Use zero or a positive number with up to one decimal place for each GB field.", percent: 0 };
  if (values.length !== 5 || !values.every(v => /^\d{1,5}([.,]\d)?$/.test(v.trim()))) return empty;
  if (!/^[1-7]$/.test(values[2])) return { ...empty, detail: "Choose a time frame of 1 to 7 years." };
  const [used, growth, , downloads, buffer] = values.map(v => Math.round(Number(v.trim().replace(",", ".")) * 10));
  const peak = used + growth * Number(values[2]) + downloads;
  const planned = peak + buffer;
  const title = planned > 5120 ? "Your plan exceeds 512GB"
    : planned > 2560 ? "Plan for 512GB"
    : "Your plan fits 256GB";
  const capacity = planned <= 2560 ? 2560 : 5120;
  const space = Math.abs(capacity - planned) / 10;
  const note = planned > 5120 ? "Reduce what you keep locally by at least " + space + "GB, or look for more storage."
    : space === 0 ? "That reaches the advertised capacity exactly. Check your margin before buying."
    : space + "GB remains beyond your buffer on the " + capacity / 10 + "GB model.";
  return { title, percent: Math.min(100, planned / 5120 * 100),
    detail: peak / 10 + "GB peak use + " + buffer / 10 + "GB buffer = " + planned / 10 + "GB. " + note };
}

// Restrict all reads and writes to this widget. No storage, analytics or network requests.
export function connectStorage(root: HTMLElement) {
  // Input and select controls share a value, but DOM and Workers disagree on select.remove().
  const fields = Array.from(root.querySelectorAll<HTMLElement & { value: string }>("[data-storage-field]"));
  const heading = root.querySelector<HTMLElement>("[data-result-title]")!;
  const detail = root.querySelector<HTMLElement>("[data-result-detail]")!;
  const fill = root.querySelector<HTMLElement>("[data-estimate-fill]")!;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-example]"));
  const update = () => {
    const result = storageEstimate(fields.map(f => f.value));
    heading.textContent = result.title;
    detail.textContent = result.detail;
    fill.style.width = result.percent + "%";
  };
  const selectExample = (event: Event) => {
    const key = (event.currentTarget as HTMLButtonElement).dataset.example;
    const values = key === "travel" ? examples.travel : examples.weekend;
    fields.forEach((field, i) => { field.value = values[i]; });
    update();
  };
  root.addEventListener("input", update);
  root.addEventListener("change", update);
  buttons.forEach(button => button.addEventListener("click", selectExample));
  update();
  return () => {
    root.removeEventListener("input", update);
    root.removeEventListener("change", update);
    buttons.forEach(button => button.removeEventListener("click", selectExample));
  };
}
