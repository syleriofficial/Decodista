import { ResponsiveImage } from "@/components/responsive-image";
import { Fragment } from "react";
import Link from "@/components/app-link";
import type { ContentBlock, RichText } from "@/lib/content";

export function RichTextContent({ content }: { content: RichText }) {
  if (typeof content === "string") return content;

  return content.map((item, index) => {
    if (typeof item === "string") return <Fragment key={index}>{item}</Fragment>;

    switch (item.type) {
      case "strong":
        return <strong key={index}>{item.text}</strong>;
      case "emphasis":
        return <em key={index}>{item.text}</em>;
      case "delete":
        return <del key={index}>{item.text}</del>;
      case "code":
        return <code key={index}>{item.text}</code>;
      case "link":
        return item.href.startsWith("/")
          ? <Link key={index} href={item.href}>{item.text}</Link>
          : <a key={index} href={item.href} target="_blank" rel="noopener noreferrer">{item.text}</a>;
      case "break":
        return <br key={index} />;
    }
  });
}

export function ArticleBody({ blocks, className = "" }: { blocks: ContentBlock[]; className?: string }) {
  return (
    <div className={`article-prose ${className}`.trim()}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return block.level === 2 ? <h2 key={block.id} id={block.id}>{block.text}</h2> : <h3 key={block.id} id={block.id}>{block.text}</h3>;
          case "paragraph":
            return <p key={index}><RichTextContent content={block.text} /></p>;
          case "list": {
            const Tag = block.style === "ordered" ? "ol" : "ul";
            const isChecklist = block.style === "checklist";
            return <Tag className={isChecklist ? "article-checklist" : undefined} key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{isChecklist ? <><span aria-hidden="true" className="article-checklist-box">☐</span><span><RichTextContent content={item} /></span></> : <RichTextContent content={item} />}</li>)}</Tag>;
          }
          case "quote":
            return <blockquote key={index}><p><RichTextContent content={block.text} /></p>{block.attribution && <cite>{block.attribution}</cite>}</blockquote>;
          case "callout":
            return <aside className="article-callout" key={index}><strong>{block.title}</strong><p><RichTextContent content={block.text} /></p></aside>;
          case "code":
            return <pre key={index} aria-label={`${block.language} code example`}><code>{block.code}</code></pre>;
          case "table":
            return <figure className="table-figure" key={index}><span className="table-scroll-hint">Scroll sideways to view all columns</span><div className="table-scroll" role="region" aria-label="Scrollable comparison table" tabIndex={0}><table><thead><tr>{block.headers.map((header, headerIndex) => <th scope="col" key={headerIndex}><RichTextContent content={header} /></th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}><RichTextContent content={cell} /></td>)}</tr>)}</tbody></table></div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
          case "image":
            return <figure className="prose-image" key={index}><div className="prose-image-frame" style={block.src === "/images/uploads/pdf-editor-licensing-models.webp" ? { aspectRatio: "1200 / 1450" } : block.src === "/images/uploads/decodista-whatsapp-phone-vs-backup.webp" ? { aspectRatio: "786 / 941" } : block.src === "/images/uploads/decodista-whatsapp-safe-cleanup.webp" ? { aspectRatio: "886 / 941" } : undefined}><ResponsiveImage src={block.src} alt={block.alt} fill sizes="(max-width: 800px) 100vw, 760px" /></div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
        }
      })}
    </div>
  );
}
