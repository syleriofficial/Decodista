export const psSample = [
  ["Astro Bot", "59.99", "49.99"],
  ["Gran Turismo 7", "39.59", "39.99"],
  ["Marvel’s Spider-Man 2", "69.99", "44.99"],
  ["Ratchet & Clank: Rift Apart", "66.59", "19.99"],
  ["The Last of Us Part I", "39.99", "34.99"],
  ["Elden Ring", "38.99", "34.99"],
] as const;

export const psPrices = {
  US: { unit: "$", hardware: ["599.99", "649.99", "79.99"], games: psSample.flatMap(([, download, disc]) => [download, disc, ""]) },
  UK: { unit: "£", hardware: ["519.99", "569.99", "69.99"], games: [] },
};
export type PsMarket = keyof typeof psPrices;

// Work in minor units. A blank disc is unavailable, while zero is a free loan or an owned copy.
function minorUnits(raw: string) {
  const s = raw.trim();
  if (!/^[0-9]{1,8}([.][0-9]{1,2})?$/.test(s)) return null;
  const [whole, fraction = ""] = s.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

type YearCost = {
  digital: string;
  disc: string;
  digitalBar: number;
  discBar: number;
  lead: string;
};

export function psCost(market: PsMarket, hardware: string[], games: string[]) {
  const unit = psPrices[market].unit;
  const money = (v: number) => unit + (v / 100).toLocaleString(market === "UK" ? "en-GB" : "en-US", {
    minimumFractionDigits: v % 100 === 0 ? 0 : 2, maximumFractionDigits: 2,
  });
  const invalid = (note: string) => ({ title: "Check the prices", note, digital: "—", disc: "—", later: "", percent: 0, timeline: [] as YearCost[] });
  const [digital, disc, drive] = hardware.map(minorUnits);
  if (hardware.length !== 3 || digital == null || disc == null || (hardware[2].trim() && drive == null)) {
    return invalid("Enter both console prices. Use numbers such as 499.99 without currency signs or commas. The separate drive is optional.");
  }
  const gap = disc - digital;
  // Year 1 contains rows 1–2, year 2 contains 3–4, year 3 contains the remaining rows.
  const years = Array.from({length: 3}, () => ({ purchases: 0, savings: 0 }));
  let gamesTotal = 0, saved = 0, count = 0;
  for (let i = 0; i < games.length; i += 3) {
    const row = games.slice(i, i + 3).map(v => v.trim());
    if (row.length !== 3) return invalid("Each game needs three fields.");
    if (row.every(v => !v)) continue;
    const label = "Game " + (1 + i / 3) + " — ";
    const download = minorUnits(row[0]);
    const physical = row[1] ? minorUnits(row[1]) : download;
    const resale = minorUnits(row[2] || "0");
    if (download == null || physical == null || resale == null) return invalid(label + "enter a download price and use positive prices or zero, with up to two decimal places.");
    if (!row[1] && resale) return invalid(label + "enter a disc price before adding resale proceeds.");
    if (resale > physical) return invalid(label + "resale cannot exceed the disc price in this cost comparison.");
    gamesTotal += download;
    const benefit = Math.max(0, download - (physical - resale));
    const year = years[Math.min(2, Math.floor(i / 6))];
    year.purchases += download;
    year.savings += benefit;
    saved += benefit;
    count++;
  }
  const delta = gap - saved;
  const title = delta === 0 ? "Both cost the same" : (delta > 0 ? "Digital Edition" : "Disc model") + " saves " + money(Math.abs(delta));
  const note = (count === 0 ? "Console prices only. Enter a game above." : "You save " + money(saved) + " on games with the drive.") +
    (gap > 0 ? " The disc model costs " + money(gap) + " more upfront." : gap < 0 ? " The disc model already costs less upfront." : " Both consoles have the same price.");
  const diff = drive === null ? null : digital + drive - disc;
  const later = drive === null || diff === null ? "" : "Digital Edition + separate drive costs " + money(digital + drive) + " for hardware alone. " +
    (diff === 0 ? "That matches the disc model." : "That’s " + money(Math.abs(diff)) + (diff > 0 ? " more" : " less") + " than the disc model.");
  const peak = Math.max(1, digital + gamesTotal, disc + gamesTotal - saved);
  let a = digital, b = disc;
  const timeline = years.map(({ purchases, savings }) => {
    a += purchases;
    b += purchases - savings;
    return {
      digital: money(a), disc: money(b),
      digitalBar: 100 * a / peak, discBar: 100 * b / peak,
      lead: a === b ? "Tie" : (a < b ? "Digital" : "Disc") + " by " + money(Math.abs(a - b)),
    };
  });
  return { title, note, timeline, digital: money(digital + gamesTotal), disc: money(disc + gamesTotal - saved),
    later, percent: gap > 0 ? Math.min(100, 100 * saved / gap) : 100 };
}

export function connectPsCost(root: HTMLElement) {
  let market: PsMarket = "US";
  const prices = Array.from(root.querySelectorAll<HTMLInputElement>('input[type="text"]'));
  const include = Array.from(root.querySelectorAll<HTMLInputElement>("[data-include]"));
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-preset]"));
  const drawer = root.querySelector<HTMLDetailsElement>(".ps-extra")!;
  const editor = root.querySelector<HTMLDetailsElement>(".ps-editor")!;
  const quick = root.querySelector<HTMLInputElement>("[data-quick]")!;
  const quickLabel = root.querySelector<HTMLElement>(".ps-quick")!;
  const chart = root.querySelector<HTMLElement>("[data-chart]")!;
  const years = Array.from(chart.querySelectorAll<HTMLElement>("[data-year]"));
  const clear = root.querySelector<HTMLButtonElement>("[data-clear]")!;
  const show = (name: string, value: string) => { root.querySelector<HTMLElement>("[data-ps-" + name + "]")!.textContent = value; };
  const refresh = (event?: Event) => {
    if (event?.target === quick) include[3].checked = quick.checked;
    quick.checked = include[3].checked;
    const values = prices.map((field, i) => {
      field.disabled = i >= 3 && !include[Math.floor((i - 3) / 3)].checked;
      return field.disabled ? "" : field.value;
    });
    const r = psCost(market, values.slice(0, 3), values.slice(3));
    for (const name of ["title","note","digital","disc","later"] as const) show(name, r[name]);
    if (!r.timeline.length) {
      chart.querySelectorAll<HTMLElement>("[data-label]").forEach(el => { el.textContent = "—"; });
      chart.querySelectorAll<HTMLElement>("[data-bar]").forEach(el => { el.style.width = "0%"; });
    }
    r.timeline.forEach((row, i) => {
      const group = years[i];
      for (const key of ["lead", "digital", "disc"] as const) {
        group.querySelector<HTMLElement>("[data-label=" + key + "]")!.textContent = row[key];
      }
      for (const key of ["digitalBar", "discBar"] as const) {
        group.querySelector<HTMLElement>("[data-bar=" + key + "]")!.style.width = row[key] + "%";
      }
    });
  };
  const setGames = (games: string[]) => {
    prices.slice(3).forEach((input, i) => { input.value = games[i] ?? ""; });
    include.forEach((control, i) => {
      control.checked = true;
      const name = games[i*3] ? psSample[i][0] : "Game " + (i+1);
      show("row" + i, name);
      control.setAttribute("aria-label", "Include " + name);
    });
    quickLabel.hidden = games.length !== psPrices.US.games.length;
    drawer.open = false;
    refresh();
  };
  const switchPreset = (event: Event) => {
    const key = (event.currentTarget as HTMLButtonElement).dataset.preset;
    market = key === "UK" ? "UK" : "US";
    const data = psPrices[market];
    data.hardware.forEach((v,i) => { prices[i].value = v; });
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.preset === key)));
    show("unit", data.unit);
    editor.open = key === "UK";
    setGames(key === "pair" ? data.games.slice(0,6) : data.games);
  };
  const clearGames = () => {
    buttons.forEach(b => b.setAttribute("aria-pressed", "false"));
    setGames([]);
  };
  buttons.forEach(b => b.addEventListener("click", switchPreset));
  clear.addEventListener("click", clearGames);
  root.addEventListener("input", refresh);
  refresh();
  return () => {
    buttons.forEach(b => b.removeEventListener("click", switchPreset));
    clear.removeEventListener("click", clearGames);
    root.removeEventListener("input", refresh);
  };
}
