"use client";

/* DS port of Allison's MercerMarkdown (allison-procurement/frontend/src/components/mercer/MercerMarkdown.tsx). The portal
   uses react-markdown + remark-gfm; the DS has neither dependency, so this is a small renderer for the subset an agent
   answer uses: # headings, paragraphs, - / 1. lists, **bold**, *italic*, `code`, ``` blocks, [links](url), > quotes,
   --- rules and GFM pipe tables. The element styles are the portal's, on DS tokens; tables scroll inside their own box
   so a wide table never pushes the ~360px panel sideways. No HTML is ever injected: text becomes React text nodes. */

import type { ReactNode } from "react";
import { T } from "./shared";

export interface AgentMarkdownProps {
  text: string;
  /** Body size: 13px (Mercer panel, default) or 14px (supply-chain panel). */
  size?: 13 | 14;
}

let keySeed = 0;
const k = () => `md${keySeed++}`;

/** Inline: `code`, **bold**, *italic* / _italic_, [label](href). */
function inline(src: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*|_[^_\s][^_]*_)|(\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const tok = m[0];
    if (m[1]) {
      out.push(
        <code key={k()} className="rounded px-1 py-0.5 font-mono text-[12px]" style={{ background: T.sunken, color: T.text }}>
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (m[2]) {
      out.push(<strong key={k()} className="font-semibold" style={{ color: T.text }}>{inline(tok.slice(2, -2))}</strong>);
    } else if (m[3]) {
      out.push(<em key={k()}>{inline(tok.slice(1, -1))}</em>);
    } else if (m[4]) {
      const label = tok.slice(1, tok.indexOf("]"));
      const href = tok.slice(tok.indexOf("(") + 1, -1);
      const safe = /^(https?:|mailto:|\/|#)/i.test(href) ? href : undefined;
      out.push(
        <a key={k()} href={safe} target="_blank" rel="noreferrer" className="font-medium underline" style={{ color: T.ai }}>
          {label}
        </a>,
      );
    }
    last = m.index + tok.length;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

const cells = (line: string) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

export function AgentMarkdown({ text, size = 13 }: AgentMarkdownProps) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const body = { fontSize: size, lineHeight: 1.6, color: T.text } as const;
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    // Fenced code
    if (line.trim().startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) buf.push(lines[i++]);
      i++;
      blocks.push(
        <pre key={k()} className="my-2">
          <code className="block overflow-x-auto rounded-md p-2.5 font-mono text-[12px] leading-relaxed" style={{ background: T.sunken, color: T.text }}>
            {buf.join("\n")}
          </code>
        </pre>,
      );
      continue;
    }
    // Heading
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      const fs = level === 1 ? size + 2 : level === 2 ? size + 1 : size;
      const Tag = (`h${level}` as unknown) as "h1";
      blocks.push(
        <Tag key={k()} className="mb-1.5 mt-3 font-semibold first:mt-0" style={{ fontSize: fs, color: T.text }}>
          {inline(h[2])}
        </Tag>,
      );
      i++;
      continue;
    }
    // Rule
    if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      blocks.push(<hr key={k()} className="my-3" style={{ border: "none", borderTop: `1px solid ${T.border}` }} />);
      i++;
      continue;
    }
    // Table: header row then a |---| separator
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) rows.push(cells(lines[i++]));
      blocks.push(
        <div key={k()} className="my-2 overflow-x-auto rounded-lg" style={{ border: `1px solid ${T.border}` }}>
          <table className="w-full border-collapse text-[12px]">
            <thead style={{ background: T.sunken }}>
              <tr>
                {head.map((c) => (
                  <th key={k()} className="whitespace-nowrap px-2.5 py-1.5 text-left font-semibold" style={{ color: T.text }}>
                    {inline(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={k()}>
                  {r.map((c) => (
                    <td key={k()} className="px-2.5 py-1.5 align-top" style={{ color: T.text, borderTop: `1px solid ${T.border}`, fontVariantNumeric: "tabular-nums" }}>
                      {inline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    // Quote
    if (line.startsWith(">")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(
        <blockquote key={k()} className="my-2 border-l-2 pl-3 italic" style={{ fontSize: size, borderColor: T.aiBorder, color: T.textSecondary }}>
          {inline(buf.join(" "))}
        </blockquote>,
      );
      continue;
    }
    // Lists
    const ul = /^\s*[-*]\s+/;
    const ol = /^\s*\d+[.)]\s+/;
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line);
      const re = ordered ? ol : ul;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i])) items.push(lines[i++].replace(re, ""));
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List key={k()} className={`my-1.5 flex flex-col gap-1 pl-5 ${ordered ? "list-decimal" : "list-disc"}`} style={body}>
          {items.map((it) => (
            <li key={k()}>{inline(it)}</li>
          ))}
        </List>,
      );
      continue;
    }
    // Paragraph: consecutive plain lines
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|>|```|\s*[-*]\s|\s*\d+[.)]\s)/.test(lines[i])) buf.push(lines[i++]);
    if (!buf.length) buf.push(lines[i++]);
    blocks.push(
      <p key={k()} className="my-1.5 first:mt-0" style={body}>
        {inline(buf.join(" "))}
      </p>,
    );
  }
  return <div className="min-w-0">{blocks}</div>;
}
