import { ResponsiveImage } from "@/components/responsive-image";

const photos = [
  {
    file: "ps5-original-digital",
    alt: "Original PS5 Digital Edition with an uninterrupted side cover and a controller in front",
    title: "Original Digital Edition",
    cue: "One continuous side panel. No drive upgrade.",
    source: "https://commons.wikimedia.org/wiki/File:PS5DigitalEdition.png",
    author: "Wfrmsf", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    file: "ps5-slim-drive",
    alt: "Slim PS5 with a horizontal seam in the cover and a vertical disc slot low on the right",
    title: "Slim with drive",
    cue: "Split panels. Disc slot on the lower right.",
    source: "https://commons.wikimedia.org/wiki/File:Playstation_5_mod%C3%A8le_slim_%28%C3%A9dition_standard_avec_lecteur_de_disque_amovible.png",
    author: "Back to our history", license: "CC0 1.0", terms: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
];

export function PsPhotos() {
  return <figure className="ps-photos">
    <div className="ps-photo-head">Buying used? Look for the seam</div>
    <div className="ps-photo-pair">
      {photos.map(p => <div className="ps-photo-card" key={p.file}>
        <div className="ps-photo-frame"><ResponsiveImage src={"/images/editorial/" + p.file + ".webp"} alt={p.alt} sizes="(max-width: 760px) 40vw, 270px" /></div>
        <strong>{p.title}</strong>
        <span>{p.cue}</span>
        <small><a href={p.source}>{p.author}</a> · <a href={p.terms}>{p.license}</a></small>
      </div>)}
    </div>
    <figcaption>Two generations, shown at different scales. The older Digital Edition on the left cannot take the detachable drive. Compare Sony’s current slim <a href="https://direct.playstation.com/en-us/buy-consoles/playstation5-digital-edition-console-825-gb">Digital Edition</a> and <a href="https://direct.playstation.com/en-us/buy-consoles/playstation5-console-1-tb">disc console</a>. Photos from Wikimedia Commons, converted to WebP. The Digital Edition copy retains its CC BY-SA 4.0 license.</figcaption>
  </figure>;
}
