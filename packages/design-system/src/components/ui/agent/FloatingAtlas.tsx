"use client";

import { useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AiStar } from "../AiStar";
import { Button } from "../../Button";
import { ArrowsOutSimple, ChatCircleDots, ChatText, DotsSixVertical, Microphone, PaperPlaneRight, X, ArrowUUpLeft } from "@phosphor-icons/react";
import { useChatPanel } from "./AgentChatContext";
import { AgentMascotAssets, GlobeMascot, mascotFor, type Mascot } from "./AgentMascot";

/**
 * Atlas out on the page, not inside the chat panel (Ashish, 26 Nov: "the mascot should be movable to any place …
 * stay outside the chat panel, not limited to it"). On every company's Atlas seat (27 Nov: "lets have this expereince
 * everywhere in the portal for atlas pages"; it began in Fossil as a trial); seats with another agent keep their panel.
 *
 * He lives in his home: a dark bar floating at the bottom of the page, centred on the content, where he stands in a
 * seat at the left end beside an "Ask Atlas anything" field (Ashish, 27 Nov: "let there be floating rectangular box
 * where we will have agent home … user can drag the agent from the bar itself. also user can click on it and start chat
 * by typing"). Drag him out of it and he stays where he lands, remembered across pages and reloads; left alone, he
 * goes home through a wormhole ("once user is not using the agent anymore the agent should move there"), and dropped
 * on the bar he steps straight into his seat. A click just waves (or twirls); it does not open the chat ("on click of the
 * mascot the chat panel should not open"). Dropped on something — a card, a row, a chart — he asks whether you want
 * to know about it and offers two questions; picking one opens the chat and asks it ("as the maskot is dropped
 * somewhere its give a comment like ui with asking do you want to know somehting about it"). While someone types
 * in the chat he bends down with his glass to read. When the chat is open and he would stand on it, he steps out to
 * its left; his own spot is kept.
 *
 * Mercer does all of this too, on White Cap's buyer seat (Ashish, 28 Nov: "lets make the mercer mascot and chat to have
 * similar expereince we have added for atlas"): his own bar ("Ask Mercer anything"), his own spot, his binoculars where
 * Atlas has his glass. Whichever agent the seat has roams; the other is not on the page.
 */

/* Where each agent was left, kept apart. Atlas's v2: the corner home of v1 is now the bar; nothing stored means home. */
const KEYS: Record<Mascot, string> = { atlas: "navanta.atlas.spot.v2", mercer: "navanta.mercer.spot.v1", iris: "navanta.iris.spot.v1", christy: "navanta.christy.spot.v1" };
const SIZE = 84; // smaller on the page (Ashish, 26 Nov: "make the mascot smaller"; was 112)
const WIDTH = Math.round(SIZE * (764 / 720));
const MARGIN = 16;
const BUBBLE_W = 272;
const BUBBLE_H = 150; // about: the header, the answer and the follow-up
const BUBBLE_MS = 15000;

/** Where he stands, as distances from the window's right and bottom edges, so a resize keeps him in view. */
type Spot = { right: number; bottom: number };
const HOME: Spot = { right: 28, bottom: 24 }; // only if the page area can't be measured

/* His home: a white bar at the bottom of the page area (centred on the content, not the whole window), like the cards
   on the page, with his seat at its left end and the ask field beside it. */
type Dock = { left: number; width: number; bottom: number };
const DOCK_H = 44;
const FIELD_MAX_H = 20 * 5 + 22; // five lines of the field, with its padding // a slim bar (Ashish, 27 Nov: "the height needs to be a bit small"; was 56)
const DOCK_W = 470; // room for the open-the-chat button at its end (28 Nov); was 440
const DOCK_BOTTOM = 16;
/* The bar moves along the bottom of the window by the grip at its left end (Ashish, 28 Nov: "over here of the floating
   bar we need draging option"; "this should be dragable only at the bottom"), and settles in one of three places: the
   left of the page, its centre or its right ("when draggin bottom give three options center left or right"). Dragged,
   it follows the pointer, a dashed outline shows where it will settle, and let go it glides there. The place is kept
   per browser; a double-click on the grip centres it again. */
type BarSpot = "left" | "centre" | "right";
const BAR_SPOTS: BarSpot[] = ["left", "centre", "right"];
const BAR_KEY = "navanta.agent-bar.v2"; // v1 kept a free sideways offset
const BAR_GLIDE_MS = 220;
/* At home in the bar he is drawn smaller, scaled about his feet (Ashish, 27 Nov: "keep the agent smaller when the agent
   is here"); picked up, he is his full size again at once. */
const HOME_K = 0.78; // "not that small" (was 0.62)
const HELLO_K = 1.25; // in the middle of the empty chat
/* In his bar he is now his full size, the same as out on the page (Ashish, 30 Nov: "make the mascot size in the chat and
   in the canvas should be same size"); his seat in the bar is sized for that. */
/* His standard size, a little shorter (Ashish, 2 Dec: "reduce the height of the mascot as standard and keep that same
   height when dropped in the canvas"): the same in his bar, picked up and put down out on the page. */
const STD_K = 0.8;
const BAR_K = STD_K;
const SEAT_W = Math.round(WIDTH * 0.78) + 18 + 12;
/* Iris is tall and slim: Atlas's seat left a wide empty gap beside her in the bar (Ashish, 29 Nov: "here seems to be
   too much space here") */
const seatW = (who: string | null | undefined) => (who?.trim().toLowerCase() === "iris" ? 70 : SEAT_W);
const CHIP_W = 108; // his seat while he's out holds the "Call home" chip
const SEAT_HALF = 28; // half the chat header's seat (ChatPanel's [data-atlas-seat], 56 px)
const LEGS = 6; // in the chat header, the middle of his legs above his feet: the header's row is centred on it
/** The bar's width over the page area, and its three places there: 16 px in from the area's left edge, centred on it,
 *  and 16 px in from its right edge. */
function dockFrame(): { width: number; at: Record<BarSpot, number> } | null {
  if (typeof window === "undefined") return null;
  const r = document.querySelector<HTMLElement>("[data-page-area]")?.getBoundingClientRect();
  const left0 = r ? r.left : 0;
  const w0 = r ? r.width : window.innerWidth;
  const width = Math.max(260, Math.min(DOCK_W, w0 - 32));
  const left = Math.round(left0 + 16);
  const right = Math.max(left, Math.round(left0 + w0 - width - 16));
  return { width, at: { left, centre: Math.round(left0 + (w0 - width) / 2), right } };
}
/** The bar at the bottom of the window: in one of its three places, or, while it is dragged, at a left edge kept
 *  between the outer two. */
function placeDock(at: BarSpot | number = "centre"): Dock | null {
  const f = dockFrame();
  if (!f) return null;
  const left = typeof at === "number" ? Math.min(Math.max(Math.round(at), f.at.left), f.at.right) : f.at[at];
  return { left, width: f.width, bottom: DOCK_BOTTOM };
}
/** The place nearest a bar whose left edge is at `left`: where it settles when let go. */
function nearestSpot(left: number): BarSpot {
  const f = dockFrame();
  if (!f) return "centre";
  return BAR_SPOTS.reduce((best, s) => (Math.abs(f.at[s] - left) < Math.abs(f.at[best] - left) ? s : best), "centre");
}
function readBar(): BarSpot {
  try {
    const v = localStorage.getItem(BAR_KEY);
    if (v === "left" || v === "centre" || v === "right") return v;
  } catch {
    /* storage blocked: the bar sits in the centre */
  }
  return "centre";
}
function keepBar(s: BarSpot) {
  try {
    if (s === "centre") localStorage.removeItem(BAR_KEY);
    else localStorage.setItem(BAR_KEY, s);
  } catch {
    /* not kept: it stays here until the page is reloaded */
  }
}
/** Whether a point on screen is over the open chat panel. */
function overChatAt(x: number, y: number): boolean {
  return [...document.querySelectorAll("[data-chat-dock]")].some((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  });
}
/** Where his box stands when he is home: his feet (which he is scaled about) in his seat, just above the bar's bottom
 *  edge, so his small figure sits in the bar with his head just over it. */
function homeOf(d: Dock | null, who?: string): Spot {
  if (!d || typeof window === "undefined") return HOME;
  const feetX = d.left + 6 + seatW(who) / 2 - 5; // (the grip is at the bar's right end now; its seat starts 6 px in) 7 px further
  // left than it was (Ashish, 30 Nov: "move the mascot a bit on the left")
  const feetUp = d.bottom + 13; // moved up a little (Ashish, 27 Nov: "move it up a bit"; was 5)
  return { right: window.innerWidth - feetX - WIDTH / 2, bottom: feetUp - (1 - FEET_Y) * SIZE };
}

/** What he was dropped on, and the two questions he offers about it. */
/* What he was dropped on and the two questions he offers about it. He thinks first (bends down to look at it with his
   glass), then asks (stands up straight, and the bubble turns into the questions). */
type Bubble = { subject: string; answer: string; phase: "thinking" | "asking" };
const THINK_MS = 1500;

/** Where he was left out on the page; null when he is home (or storage is blocked). */
function readSpot(key: string): Spot | null {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "null") as Spot | null;
    if (v && Number.isFinite(v.right) && Number.isFinite(v.bottom)) return v;
  } catch {
    /* storage blocked or bad value: start at home */
  }
  return null;
}
function remember(key: string, s: Spot | null) {
  try {
    if (s) localStorage.setItem(key, JSON.stringify(s));
    else localStorage.removeItem(key);
  } catch {
    /* not remembered: fine */
  }
}

function clamp(s: Spot): Spot {
  if (typeof window === "undefined") return s;
  return {
    right: Math.min(Math.max(s.right, MARGIN), window.innerWidth - WIDTH - MARGIN),
    bottom: Math.min(Math.max(s.bottom, MARGIN), window.innerHeight - SIZE - MARGIN),
  };
}

/* Through the portals: out where he stands, then in where he lands (the keyframes are in globals.css). */
const WARP_OUT_MS = 220; // quick (Ashish, 27 Nov: "make the transition animation smoother and quicker", then "still not that
const WARP_IN_MS = 280; //   quick"): about half a second through the portals (was 620 + 720, then 420 + 480)
const FEET_Y = 0.91; // his feet, from the top of his box
const PORTAL_W = Math.round(WIDTH * 1.05);
/* Left away from home and untouched this long, he goes home through a wormhole: pulled in, spinning, where he stands,
   and spun back out in his corner (Ashish, 26 Nov: "we need a way to bring the agent home if its been left for a long
   time. maybe make a worm hole to hide it and then give a wormhole expereince"). */
const IDLE_HOME_MS = 30_000;
const NUDGE_PX = 80; // how far the chat panel must be carried before he loses his balance
const PULL_PX = 4; // and how briskly (px a frame)
const BALANCE_MS = Math.round((40 * 1000) / 24); // his balancing move (GlobeMascot's balance strips), played through
const REST_MS = 400; // the chat panel still this long, and a new drag unsettles him again // back to his bar once he's not being used (27 Nov); was a minute, to the corner
const HOLE_OUT_MS = 900;
const HOLE_IN_MS = 1000;
const HOLE_D = Math.round(WIDTH * 1.5);
const atHome = (s: Spot, h: Spot) => Math.abs(s.right - h.right) < 4 && Math.abs(s.bottom - h.bottom) < 4;
const reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const short = (t: string, n = 46) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);
const isFigure = (t: string) => t.length <= 14 && /^[\s$€£~+−-]*[\d.,]+\s*[%×xKMBk]?\b/.test(t);

/**
 * The thing under his feet: the smallest card-sized element there that reads as one subject (a title and a few
 * lines — a KPI card, a table row, a chart), and the figure on it if it has one. Falls back to the page heading.
 */
function subjectAt(x: number, y: number, skip: (el: Element) => boolean): { title: string; figure?: string } | null {
  const hits = document.elementsFromPoint(x, y).filter((el) => !skip(el));
  for (const hit of hits.slice(0, 3)) {
    let el: HTMLElement | null = hit as HTMLElement;
    for (let depth = 0; el && depth < 9; depth++, el = el.parentElement) {
      if (el === document.body) break;
      const r = el.getBoundingClientRect();
      if (r.width < 110 || r.height < 36) continue;
      const lines = (el.innerText || "").split("\n").map((l) => l.trim()).filter(Boolean);
      const text = lines.join(" ");
      if (lines.length >= 2 && lines.length <= 14 && text.length <= 420) {
        const title = lines.find((l) => !isFigure(l) && l.length > 2);
        if (!title) continue;
        return { title, figure: lines.find(isFigure) };
      }
      if (text.length > 420) break; // climbed past anything card-sized
    }
  }
  const h1 = document.querySelector("h1")?.textContent?.trim();
  return h1 ? { title: h1 } : null;
}

/**
 * What the agent says first about what it was dropped on (Ashish, 29 Nov: "it should start answering first in these
 * kind of places, then user should given option to ask any further question"). Read from the page itself: in a table,
 * the row it landed on, the column under its feet and the row's other figures; elsewhere, the card's own lines.
 */
function answerAt(x: number, y: number, skip: (el: Element) => boolean, s: { title: string; figure?: string }): string {
  const hit = document.elementsFromPoint(x, y).find((el) => !skip(el)) as HTMLElement | undefined;
  /* A column heading: what the column means, from the heading's own description line (Ashish, 29 Nov: "these need
     meaning of what it does") */
  const th = hit?.closest<HTMLElement>("th, [role='columnheader']");
  if (th) {
    const lines = (th.innerText || "").split("\n").map((l) => l.trim()).filter(Boolean);
    const title = lines[0] ?? s.title;
    const desc = lines.slice(1).join(", ").replace(/\s*·\s*/g, ", ").replace(/\s+[–-]\s+/g, " minus ").replace(/\s+\+\s+/g, " plus ");
    const table = th.closest("table");
    const group = (() => {
      const rows = table ? [...table.querySelectorAll<HTMLElement>("thead tr")] : [];
      if (rows.length < 2) return "";
      const x = th.getBoundingClientRect().left + th.getBoundingClientRect().width / 2;
      const g = [...rows[0].querySelectorAll<HTMLElement>("th")].find((c) => {
        const r = c.getBoundingClientRect();
        return x >= r.left && x <= r.right;
      });
      return (g?.innerText ?? "").trim();
    })();
    const sign =
      /minus/.test(desc) ? ` Above zero means the first is higher; below zero, the second.` : "";
    return desc
      ? `${title}${group ? ` (${group})` : ""} is the ${desc}.${sign}`
      : `${title}${group ? ` (${group})` : ""}: a column of this table.`;
  }
  const cell = hit?.closest<HTMLElement>("td, [role='cell'], [role='gridcell']");
  const row = cell?.closest<HTMLElement>("tr, [role='row']");
  const clean = (t: string | null | undefined) => (t ?? "").replace(/\s+/g, " ").trim();
  if (cell && row) {
    const cells = [...row.querySelectorAll<HTMLElement>("td, [role='cell'], [role='gridcell']")];
    const table = row.closest("table, [role='table'], [role='grid']");
    const heads = table ? [...table.querySelectorAll<HTMLElement>("thead tr:last-child th, [role='columnheader']")] : [];
    const head = (i: number) => clean(heads[i]?.innerText.split("\n")[0]);
    const label = clean(cells[0]?.innerText.split("\n").filter(Boolean).slice(0, 2).join(" · "));
    const i = cells.indexOf(cell);
    const val = (c: HTMLElement | undefined) => clean(c?.innerText.split("\n").filter(Boolean).join(" "));
    const here = i > 0 && head(i) ? `${head(i)} is ${val(cell)}` : val(cell);
    const others = cells
      .map((c, j) => ({ h: head(j), v: val(c) }))
      .filter((c, j) => j > 0 && j !== i && c.h && c.v && /\d/.test(c.v) && c.v.length <= 40)
      .slice(0, i <= 0 ? 4 : 3)
      .map((c) => `${c.h} ${c.v}`);
    /* landed on the row's own name: the row's figures; elsewhere: the figure under its feet, then the others */
    if (i <= 0 || val(cell) === label || label.includes(val(cell)))
      return `${label}: ${others.length ? others.join("; ") : "nothing else on this row yet"}.`;
    return `${label ? `${label}: ` : ""}${here}.${others.length ? ` Alongside it: ${others.join("; ")}.` : ""}`;
  }
  // elsewhere: the card's own description line, which says what it shows
  const card = (hit?.closest<HTMLElement>("[data-slot='card'], section, article") ?? null);
  const desc = (card?.innerText ?? "").split("\n").map((l) => l.trim()).filter((l) => l && l !== s.title && !isFigure(l))[0];
  if (desc) return `${s.title}${s.figure ? ` (${s.figure})` : ""}: ${desc.replace(/\s*·\s*/g, ", ")}.`;
  return s.figure ? `${s.title} reads ${s.figure} here.` : `${s.title}: a section of this page.`;
}

/* The browser's own speech recognition (Chrome, Edge, Safari), typed as little as is used. */
type Recognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
function recognizer(): (new () => Recognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * DS port of the portal's FloatingAtlas: the agent's mascot out on the page (walks, warps through portals, is dragged,
 * explains what it is dropped on) with its ask bar docked at the bottom. The portal read the seat's agent from the
 * persona; here it is `agentName` (and `mascot`, which defaults from the name). Needs an `AgentChatProvider` above it.
 */
export function FloatingAtlas({ agentName, mascot: mascotProp, assetBase, wearsWatch }: {
  agentName: string;
  mascot?: Mascot;
  /** Where the sprites are served. Default: the AgentMascotAssets context ("/mascot"). */
  assetBase?: string;
  /** Atlas with his watch (the portal shows it on Fossil only). Default: the AgentMascotAssets context (false). */
  wearsWatch?: boolean;
}) {
  const mascot = mascotProp ?? mascotFor(agentName) ?? "atlas";
  const assets = useContext(AgentMascotAssets);
  /* Keyed by the mascot, so switching seats starts the other agent afresh at his own spot. */
  return (
    <AgentMascotAssets.Provider value={{ assetBase: assetBase ?? assets.assetBase, wearsWatch: wearsWatch ?? assets.wearsWatch }}>
      <RoamingMascot key={`${mascot}-${wearsWatch ? "w" : ""}`} name={agentName} mascot={mascot} />
    </AgentMascotAssets.Provider>
  );
}

function RoamingMascot({ name, mascot }: { name: string; mascot: Mascot }) {
  const she = mascot === "iris" || mascot === "christy";
  const { open, openChat, threadTitle } = useChatPanel();
  const spotKey = KEYS[mascot];
  const [spot, setSpot] = useState<Spot | null>(null);
  const [typing, setTyping] = useState(false);
  const [dodge, setDodge] = useState(0);
  /* Moved by the chat, he doesn't slide or walk: he sinks into a portal where he stands and rises out of another where
     he lands (Ashish, 26 Nov: "just make it hide in a portal and appear in next portal"). `dodge` is where he is drawn;
     the ref is where he is headed, and he gets there once he is through the first portal. */
  const dodgeRef = useRef(0);
  const [warp, setWarp] = useState<"out" | "in" | null>(null);
  const warpTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stopWarp = () => {
    warpTimers.current.forEach(clearTimeout);
    warpTimers.current = [];
    setWarp(null);
  };
  /* Teleport: he sinks into a portal where he stands and rises out of another where `apply` puts him. */
  const warpTo = (apply: () => void) => {
    warpTimers.current.forEach(clearTimeout);
    if (reducedMotion()) {
      warpTimers.current = [];
      setWarp(null);
      apply();
      return;
    }
    setWarp("out");
    warpTimers.current = [
      setTimeout(() => {
        apply();
        setWarp("in");
      }, WARP_OUT_MS),
      setTimeout(() => setWarp(null), WARP_OUT_MS + WARP_IN_MS),
    ];
  };
  /* While the chat is open he sits on top of the chat panel (Ashish, 27 Nov: "move mascot to top of the chat panel";
     "teleportation is the key"): drawn there instead of at his spot, which is kept for when it closes. */
  const [perch, setPerch] = useState<Spot | null>(null);
  const perchRef = useRef<Spot | null>(null);
  perchRef.current = perch;
  useEffect(() => () => warpTimers.current.forEach(clearTimeout), []);
  const [hole, setHole] = useState<"out" | "in" | null>(null);
  const holeTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => holeTimers.current.forEach(clearTimeout), []);
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const [dock, setDock] = useState<Dock | null>(null);
  const homeRef = useRef<Spot>(HOME);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  /* Picked up out of his seat he grows to his full size; he stays full size until he has landed (settle), or, if he
     was only nudged and never left, for a moment after the pointer lets go. */
  const [lifting, setLifting] = useState(false);
  /* While dragged inside the open chat he keeps his chat size; he grows to full size only out on the page (Ashish,
     29 Nov: "the agent size should only change when the moved to canvas, that is outside of the chatbox"). */
  const [overChat, setOverChat] = useState(false);
  /* Put down somewhere inside the open chat (not in a seat): he keeps his chat size there */
  const [inChat, setInChat] = useState(false);
  /* Called back into the chat (its seat or the middle of the empty chat): he takes that place's size at once, not
     after the picked-up size runs out (Ashish, 29 Nov: "when i bring back mascot in chat it should adjust the size") */
  useEffect(() => {
    if (!perch) return;
    if (liftTimer.current) clearTimeout(liftTimer.current);
    setLifting(false);
    setInChat(false);
  }, [perch]);
  useEffect(() => {
    if (!open) setInChat(false);
  }, [open]);
  const overChatRef = useRef(false);
  useEffect(() => {
    if (!lifting) {
      overChatRef.current = false;
      setOverChat(false);
    }
  }, [lifting]);
  const press = useRef<{ x: number; y: number } | null>(null);
  const liftTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (liftTimer.current) clearTimeout(liftTimer.current);
  }, []);
  const box = useRef<HTMLDivElement>(null);
  const [balance, setBalance] = useState<{ n: number; to: "left" | "right" }>({ n: 0, to: "right" });
  const bubbleEl = useRef<HTMLDivElement>(null);
  const askTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (askTimer.current) clearTimeout(askTimer.current);
  }, []);

  /* Hover (or keyboard focus) shows two ways to talk to him: chat, and the mic (Ashish, 26 Nov: "on hover of the
     mascot give the option to chat with chat icon and even mic icon to talk to the mascot"). The mic only where the
     browser can listen — no control that cannot work. */
  const [hover, setHover] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [canListen, setCanListen] = useState(false);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  useEffect(() => {
    setCanListen(!!recognizer());
    return () => rec.current?.abort();
  }, []);
  useEffect(() => {
    if (!voiceNote) return;
    const t = setTimeout(() => setVoiceNote(null), 3500);
    return () => clearTimeout(t);
  }, [voiceNote]);
  const showActions = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setHover(true);
  };
  const hideActions = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setHover(false), 350);
  };
  /* Talk to him: he listens (what he hears shows beside him), then asks the chat, which answers out loud. */
  const toggleMic = () => {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const Rec = recognizer();
    if (!Rec) return;
    const r = new Rec();
    r.lang = navigator.language || "en-US";
    r.interimResults = true;
    r.maxAlternatives = 1;
    let said = "";
    r.onresult = (e) => {
      let t = "";
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      setHeard(t);
      if (e.results[e.results.length - 1].isFinal) said = t;
    };
    r.onerror = (e) =>
      setVoiceNote(
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "Microphone access is off for this site."
          : e.error === "no-speech"
            ? "I didn't catch that. Try again?"
            : "I can't listen right now.",
      );
    r.onend = () => {
      setListening(false);
      rec.current = null;
      setHeard("");
      if (said.trim()) {
        setHover(false);
        window.dispatchEvent(new CustomEvent("atlas:ask", { detail: { q: said.trim(), speak: true } }));
      }
    };
    setVoiceNote(null);
    setHeard("");
    setListening(true);
    rec.current = r;
    try {
      r.start();
    } catch {
      setListening(false);
      setVoiceNote("I can't listen right now.");
    }
  };

  /* Which of its three places the bar is in; read once, kept when it settles. `dockNow` is where it is this moment
     (mid-drag or mid-glide too), for the handlers. */
  const barSpot = useRef<BarSpot>("centre");
  const dockNow = useRef<Dock | null>(null);
  /* Set while the bar is dragged by its grip: where the pointer went down and where the bar was then. */
  const barFrom = useRef<{ px: number; left: number } | null>(null);
  useEffect(() => {
    barSpot.current = readBar();
    const d = placeDock(barSpot.current);
    homeRef.current = homeOf(d, mascot);
    dockNow.current = d;
    setDock(d);
    const stored = readSpot(spotKey);
    setSpot(stored ? clamp(stored) : homeRef.current);
    /* The bar follows the page area (a resize, the sidebar opening or closing); if he was home, so does he. */
    const relayout = () => {
      const prev = homeRef.current;
      /* Mid-drag it stays under the pointer (kept inside the new page area); otherwise it goes back to its place. */
      const nd = placeDock(barFrom.current && dockNow.current ? dockNow.current.left : barSpot.current);
      const nh = homeOf(nd, mascot);
      homeRef.current = nh;
      dockNow.current = nd;
      setDock(nd);
      setSpot((s) => (!s ? s : atHome(s, prev) ? nh : clamp(s)));
    };
    const onTyping = (e: Event) => setTyping(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener("resize", relayout);
    window.addEventListener("atlas:typing", onTyping);
    const area = document.querySelector("[data-page-area]");
    const ro = area && typeof ResizeObserver !== "undefined" ? new ResizeObserver(relayout) : null;
    if (area && ro) ro.observe(area);
    return () => {
      window.removeEventListener("resize", relayout);
      window.removeEventListener("atlas:typing", onTyping);
      ro?.disconnect();
    };
  }, []);

  /* Room at the bottom of every page for the bar, so it never sits on the last row for good. */
  const hasDock = !!dock;
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--agent-dock-space", hasDock && !open ? `${DOCK_H + DOCK_BOTTOM + 16}px` : "0px");
    return () => {
      root.style.removeProperty("--agent-dock-space");
    };
  }, [hasDock, open]);

  /* The bar moves by its grip (Ashish, 28 Nov: "this should be dragable only at the bottom"; "when draggin bottom give
     three options center left or right"): dragged, it follows the pointer and a dashed outline marks the place it will
     settle in, the nearest of the three; let go, it glides there. The left and right arrow keys step it from place to
     place, and a double-click or Home centres it. He rides along if he is sitting in it. */
  const [barMoving, setBarMoving] = useState(false);
  const [barGhost, setBarGhost] = useState<Dock | null>(null);
  const barGlide = useRef<number | null>(null);
  useEffect(() => () => {
    if (barGlide.current) cancelAnimationFrame(barGlide.current);
  }, []);
  const putBar = (d: Dock | null) => {
    if (!d) return;
    const prev = homeRef.current;
    const nh = homeOf(d, mascot);
    homeRef.current = nh;
    dockNow.current = d;
    setDock(d);
    setSpot((s) => (!s ? s : atHome(s, prev) ? nh : s));
  };
  const stopGlide = () => {
    if (barGlide.current) cancelAnimationFrame(barGlide.current);
    barGlide.current = null;
  };
  /* Into one of the three places: a short eased glide from wherever it is (none with reduced motion), kept per browser. */
  const settleBar = (to: BarSpot) => {
    stopGlide();
    barSpot.current = to;
    keepBar(to);
    const end = placeDock(to);
    const from = dockNow.current?.left;
    if (!end || from === undefined || reducedMotion() || Math.abs(end.left - from) < 1) {
      putBar(end);
      return;
    }
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / BAR_GLIDE_MS);
      if (k >= 1) {
        barGlide.current = null;
        putBar(placeDock(barSpot.current));
        return;
      }
      const eased = 1 - (1 - k) ** 3;
      putBar(placeDock(from + (end.left - from) * eased));
      barGlide.current = requestAnimationFrame(step);
    };
    barGlide.current = requestAnimationFrame(step);
  };
  const endDrag = () => {
    barFrom.current = null;
    setBarMoving(false);
    setBarGhost(null);
  };
  const grip: GripHandlers = {
    onPointerDown: (e) => {
      stopGlide();
      barFrom.current = { px: e.clientX, left: dockNow.current?.left ?? 0 };
      setBarMoving(true);
      setBarGhost(placeDock(barSpot.current));
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e) => {
      const f = barFrom.current;
      if (!f) return;
      const d = placeDock(f.left + (e.clientX - f.px));
      putBar(d);
      if (d) setBarGhost(placeDock(nearestSpot(d.left)));
    },
    onPointerUp: (e) => {
      if (!barFrom.current) return;
      endDrag();
      settleBar(nearestSpot(dockNow.current?.left ?? 0));
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    },
    onPointerCancel: () => {
      if (!barFrom.current) return;
      endDrag();
      settleBar(barSpot.current);
    },
    onDoubleClick: () => settleBar("centre"),
    onKeyDown: (e) => {
      const i = BAR_SPOTS.indexOf(barSpot.current);
      const to =
        e.key === "ArrowLeft"
          ? BAR_SPOTS[Math.max(0, i - 1)]
          : e.key === "ArrowRight"
            ? BAR_SPOTS[Math.min(BAR_SPOTS.length - 1, i + 1)]
            : e.key === "Home"
              ? "centre"
              : null;
      if (!to) return;
      e.preventDefault();
      settleBar(to);
    },
  };

  /* The chat opens: he teleports into his seat in its header, at his small home size, in place of his icon; if the
     panel is dragged sideways he goes with it. It closes: he teleports back to his spot (usually his seat in the bar). */
  const perchKind = useRef<"hello" | "seat">("seat");
  const perchFor = (): Spot | null => {
    /* Before the conversation starts he stands in the middle of the empty chat, above the greeting
       (ChatPanel's [data-atlas-hello]); once it starts, in his seat in the header. */
    const hello = document.querySelector<HTMLElement>("[data-atlas-hello]");
    const hr = hello?.getBoundingClientRect();
    if (hello && hr && hr.width > 4) {
      perchKind.current = "hello";
      const fx = hr.left + hr.width / 2, fy = hr.bottom - 4;
      return { right: window.innerWidth - fx - WIDTH / 2, bottom: window.innerHeight - fy - (1 - FEET_Y) * SIZE };
    }
    perchKind.current = "seat";
    /* His seat in the chat's header, where his icon was (Ashish, 27 Nov: "I had meant in place of this icon. like we
       had put for the center chat"): his feet in the header row, his head just over the panel's top edge. */
    const seat = document.querySelector<HTMLElement>("[data-atlas-seat]");
    const r = seat?.getBoundingClientRect();
    if (!seat || !r || r.width < 4) return null;
    /* The panel may still be sliding up (it rises over 340 ms, he is quicker): aim where the seat will stop, not where
       it is now, by taking off what is left of the slide. */
    let dx = 0, dy = 0;
    for (let el = seat.parentElement; el; el = el.parentElement) {
      const t = getComputedStyle(el).transform;
      if (t && t !== "none") {
        const m = new DOMMatrixReadOnly(t);
        dx += m.m41;
        dy += m.m42;
      }
      if (getComputedStyle(el).position === "fixed") break;
    }
    /* The seat's own middle (it is 56 px; wider only while it holds the "Call home" chip), a few px left (Ashish, 27 Nov:
       "move few pixel left and few pixel on top"). His legs level with his name and the header's controls (28 Nov: "let
       this be aligned around legs of the mascot"): the seat sits in the header's row, centred on it, and his legs' middle
       is LEGS above his feet. ChatPanel sizes the header round that: on the floating card his head (and Mercer's hat)
       rises just over the card's top edge; docked, the column starts at the top of the window and its header is taller,
       so he stands inside it, on screen ("take full height of the page like we used have … not margin"). */
    const feetX = r.left - dx + SEAT_HALF - 6;
    /* Iris is drawn larger and taller (her ears): she sits lower in the seat so her ear tips stay on screen (Ashish,
       29 Nov: "move it a bit below other wise the ears are clipping"). */
    const feetY = r.top + r.height / 2 + LEGS - dy + (mascot === "iris" ? 30 : 0);
    return { right: window.innerWidth - feetX - WIDTH / 2, bottom: window.innerHeight - feetY - (1 - FEET_Y) * SIZE };
  };
  const hasSpot = spot !== null;
  useEffect(() => {
    if (!hasSpot) return;
    if (!open) {
      if (perchRef.current) warpTo(() => setPerch(null));
      return;
    }
    /* Straight away: he sinks while the panel rises, and finds his seat in it as he comes out the other side. */
    const t = setTimeout(() =>
      warpTo(() => {
        const p = perchFor();
        if (p) setPerch(p);
      }),
    );
    /* Locked to his seat while the panel is dragged (Ashish, 28 Nov: "when I drag this chat keep the mascot consistent
       to its place"): checked every frame, and his box moved straight away, not on the next render (it was a check every
       200 ms, so he trailed the panel and jumped). */
    /* And he balances as the panel carries him (Ashish, 28 Nov: "make animation in the mascot that give the wave effect
       like mascot is trying to balance itself"; then "don't give woble effect. I meant give the real animatoin for it
       with expression"; then "don't vibrate", "keep it like its trying to balance"): when it is pulled out from under
       him, he plays his rendered balancing move, tipping away from the pull (arms wide, a hang at the tipping point,
       back past upright once, settled; eyes squeezed with effort, then a squint of relief). Once per drag: it plays
       through, and plays again only for a new drag after the panel has rested. A slow drag doesn't unsettle him. */
    let raf = 0;
    let lastX: number | null = null, lastY: number | null = null, lastStart = -1e9, lastMove = -1e9;
    let fromX: number | null = null, fromY: number | null = null; // where the panel rested before this pull
    let lastRest = 0; // when the panel last came to rest (one balance per pull)
    let kind: string | null = null;
    const follow = () => {
      const cur = perchRef.current;
      const p = cur && perchFor();
      /* The conversation started (or was cleared): he teleports between the middle of the chat and his header seat,
         rather than being carried there (which read as the panel being pulled from under him). */
      if (cur && p && kind !== null && kind !== perchKind.current) {
        kind = perchKind.current; lastX = lastY = null;
        warpTo(() => {
          const q = perchFor();
          if (q) setPerch(q);
        });
        raf = requestAnimationFrame(follow);
        return;
      }
      if (cur && p) kind = perchKind.current;
      if (cur && p && (Math.abs(p.right - cur.right) > 0.5 || Math.abs(p.bottom - cur.bottom) > 0.5)) {
        perchRef.current = p;
        if (box.current) {
          box.current.style.right = `${p.right}px`;
          box.current.style.bottom = `${p.bottom}px`;
        }
        setPerch(p);
      }
      if (cur && p) {
        const dx = lastX !== null ? p.right - lastX : 0; // + : the panel moved left
        const moved = lastX !== null && lastY !== null ? Math.hypot(dx, p.bottom - lastY) : 0;
        lastX = p.right; lastY = p.bottom;
        const now = performance.now();
        /* Not while the floating chat is being resized from its left side: his seat moves, but the card isn't pulled
           from under him (ChatPanel's FloatResizers marks the resize on the root). */
        /* Only a real pull unsettles him, not a small nudge (Ashish, 30 Nov: "on smaller nudge of the chat container,
           don't show this animation"): the panel carried NUDGE_PX from where it rested, briskly (PULL_PX a frame). */
        if (moved > 1.5 && !document.documentElement.dataset.chatResizing) {
          if (now - lastMove > REST_MS) { fromX = p.right - dx; fromY = p.bottom; }
          const far = fromX !== null && fromY !== null ? Math.hypot(p.right - fromX, p.bottom - fromY) : 0;
          if (far > NUDGE_PX && moved > PULL_PX && now - lastStart > BALANCE_MS && lastStart < lastRest) {
            lastStart = now;
            /* Which way he tips: from the whole pull, not this frame's step (one frame's step was often 0 and read as
               "right", so he always tipped right: Ashish, 30 Nov, "the balance is always on the right side move"). Carried
               left he tips right, carried right he tips left; pulled straight up or down, he takes turns. */
            const across = fromX !== null ? p.right - fromX : 0;
            setBalance((b) => ({
              n: b.n + 1,
              to: Math.abs(across) > 12 ? (across > 0 ? "right" : "left") : b.to === "right" ? "left" : "right",
            }));
          }
          lastMove = now;
        } else if (now - lastMove > REST_MS) lastRest = now;
      }
      raf = requestAnimationFrame(follow);
    };
    raf = requestAnimationFrame(follow);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [open, hasSpot]);

  /* Dragged out of his seat in the chat's header while it is open, the seat shows a "Call home" chip, as his bar's seat
     does (Ashish, 28 Nov: "need bring home button here as well to bring the agent home"). ChatPanel draws it (the
     header is its own); this says when he is away (also on the root element, for a header drawn later) and listens
     for the chip, which teleports him back into the seat. */
  const [leftSeat, setLeftSeat] = useState(false);
  useEffect(() => setLeftSeat(false), [open]);
  const away = open && leftSeat && !warp;
  useEffect(() => {
    const root = document.documentElement;
    if (away) root.dataset.agentAway = "true";
    else delete root.dataset.agentAway;
    window.dispatchEvent(new CustomEvent("atlas:seat", { detail: { away } }));
  }, [away]);
  useEffect(
    () => () => {
      delete document.documentElement.dataset.agentAway;
      window.dispatchEvent(new CustomEvent("atlas:seat", { detail: { away: false } }));
    },
    [],
  );
  const callToSeat = useRef<() => void>(() => {});
  callToSeat.current = () => {
    setLeftSeat(false);
    setBubble(null);
    warpTo(() => {
      const p = perchFor();
      if (p) setPerch(p);
    });
  };
  useEffect(() => {
    const on = () => callToSeat.current();
    window.addEventListener("atlas:seat-call", on);
    return () => window.removeEventListener("atlas:seat-call", on);
  }, []);

  /* Home to his bar through a wormhole: pulled in, spinning, where he stands, and thrown out into his seat. */
  /* Home to his seat in the bar. By the same portal teleport as the chat panel's (Ashish, 27 Nov: "make the call home
     transition to be same as how we have for chat panel"): "Call home" and scrolling the page. Left alone a while, he
     still goes by the wormhole he was given for that. Sitting in the chat's header, he just goes home when it closes. */
  const goHome = (via: "portal" | "wormhole" = "portal") => {
    const home = homeRef.current;
    const arrive = () => {
      if (box.current && !perchRef.current) {
        box.current.style.right = `${home.right}px`;
        box.current.style.bottom = `${home.bottom}px`;
      }
      dodgeRef.current = 0;
      setDodge(0);
      setSpot(home);
      remember(spotKey, null);
    };
    setBubble(null);
    if (reducedMotion() || perchRef.current) return arrive();
    if (via === "portal") return warpTo(arrive);
    holeTimers.current.forEach(clearTimeout);
    setHole("out");
    holeTimers.current = [
      setTimeout(() => {
        arrive();
        setHole("in");
      }, HOLE_OUT_MS),
      setTimeout(() => setHole(null), HOLE_OUT_MS + HOLE_IN_MS),
    ];
  };

  /* Scrolling the page means the reader has moved on from where he was put: he goes home (Ashish, 27 Nov: "when user
     starts to scroll the agent should come back to the home"). Counted from where the page was when he was set down,
     so a nudge of the wheel doesn't send him off; the chat's own scrolling doesn't count. */
  const scrollAt = useRef(0);
  const onScrollRef = useRef<() => void>(() => {});
  onScrollRef.current = () => {
    const sc = document.querySelector<HTMLElement>("[data-page-scroll]");
    if (!sc || !spot || atHome(spot, homeRef.current) || hole || lifting) {
      if (sc) scrollAt.current = sc.scrollTop;
      return;
    }
    if (Math.abs(sc.scrollTop - scrollAt.current) > 48) goHome();
  };
  useEffect(() => {
    const sc = document.querySelector<HTMLElement>("[data-page-scroll]");
    if (!sc) return;
    scrollAt.current = sc.scrollTop;
    const on = () => onScrollRef.current();
    sc.addEventListener("scroll", on, { passive: true });
    return () => sc.removeEventListener("scroll", on);
  }, []);

  /* Home on his own once he's not being used: left out on the page for a while, and not while the chat is open, his
     bubble is up, he is hovered or listening, someone is typing to him in the bar, or he is already on his way. Any of
     those starts the wait again. */
  useEffect(() => {
    if (!spot || atHome(spot, homeRef.current) || open || bubble || hover || listening || warp || hole || draft) return;
    const t = setTimeout(() => goHome("wormhole"), IDLE_HOME_MS);
    return () => clearTimeout(t);
  }, [spot, open, bubble, hover, listening, warp, hole, draft]);

  /* The bubble goes on its own after a while, or with Escape. */
  useEffect(() => {
    if (!bubble) return;
    const t = setTimeout(() => setBubble(null), BUBBLE_MS);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBubble(null);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [bubble]);

  if (!spot) return null;
  /* Where he is drawn: on the chat panel while it's open, else at his spot. */
  const drawn: Spot = perch ?? { right: spot.right + dodge, bottom: spot.bottom };

  const settle = (dx: number, dy: number) => {
    if (liftTimer.current) clearTimeout(liftTimer.current);
    setLifting(false);
    const wasPerch = perchRef.current;
    let next = clamp({ right: drawn.right - dx, bottom: drawn.bottom - dy });
    setInChat(!!open && !!wasPerch && overChatAt(window.innerWidth - next.right - WIDTH / 2, window.innerHeight - next.bottom - SIZE * (1 - FEET_Y) - SIZE * 0.3));
    setPerch(null); // picked off the chat panel: he stays where he lands
    setLeftSeat(open); // and, while the chat is open, its seat offers to call him back
    /* Dropped on his bar, he steps into his seat: no question about the bar itself. */
    const feetX = window.innerWidth - next.right - WIDTH / 2;
    const feetY = window.innerHeight - next.bottom - SIZE * (1 - FEET_Y);
    const onBar =
      !!dock &&
      !open &&
      feetX >= dock.left - 12 &&
      feetX <= dock.left + dock.width + 12 &&
      feetY >= window.innerHeight - dock.bottom - DOCK_H - 16;
    if (onBar) next = homeRef.current;
    /* Move the box in the same frame the mascot is drawn back at home, so he doesn't blink back. */
    if (box.current) {
      box.current.style.right = `${next.right}px`;
      box.current.style.bottom = `${next.bottom}px`;
    }
    dodgeRef.current = 0;
    stopWarp();
    setDodge(0);
    setSpot(next);
    remember(spotKey, onBar ? null : next);
    scrollAt.current = document.querySelector<HTMLElement>("[data-page-scroll]")?.scrollTop ?? 0;
    if (onBar) {
      if (askTimer.current) clearTimeout(askTimer.current);
      return setBubble(null);
    }
    /* What did he land on? Look just above his feet, at the middle of him. */
    const left = window.innerWidth - next.right - WIDTH;
    const top = window.innerHeight - next.bottom - SIZE;
    const skip = (el: Element) =>
      !!box.current?.contains(el) || !!bubbleEl.current?.contains(el) || !!el.closest("[data-chat-dock]");
    /* Dropped over the chat itself: no questions about what lies under it (Ashish, 29 Nov: "when dragged inside the
       chat box don't do the questionare popup thing") */
    const px = left + WIDTH / 2, py = top + SIZE * 0.62;
    const overChat = [...document.querySelectorAll("[data-chat-dock]")].some((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
    });
    const found = overChat ? null : subjectAt(px, py, skip);
    if (askTimer.current) clearTimeout(askTimer.current);
    if (!found) return setBubble(null);
    setBubble({ subject: short(found.title, 40), answer: answerAt(px, py, skip, found), phase: "thinking" });
    askTimer.current = setTimeout(() => setBubble((b) => (b ? { ...b, phase: "asking" } : b)), reducedMotion() ? 500 : THINK_MS);
  };

  const ask = (q: string) => {
    setBubble(null);
    window.dispatchEvent(new CustomEvent("atlas:ask", { detail: q }));
  };
  /* Typed into his bar: the chat opens and asks it (an empty bar just takes the cursor). */
  const sendDraft = () => {
    const q = draft.trim();
    if (!q) return inputRef.current?.focus();
    setDraft("");
    ask(q);
  };
  const home = !perch && dodge === 0 && atHome(spot, homeRef.current);

  /* The bubble opens from beside his face: to the right of it, or to the left when the window has more room there;
     over or under him only when neither side fits. Kept inside the window, its tail on his face. */
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const myLeft = vw - drawn.right - WIDTH;
  const myTop = vh - drawn.bottom - SIZE;
  const FACE_Y = SIZE * 0.36; // his eyes, from the top of his box
  const roomRight = vw - MARGIN - (myLeft + WIDTH * 0.84);
  const roomLeft = myLeft + WIDTH * 0.16 - MARGIN;
  const side: "right" | "left" | "above" | "below" =
    roomRight >= BUBBLE_W + 10 && roomRight >= roomLeft
      ? "right"
      : roomLeft >= BUBBLE_W + 10
        ? "left"
        : roomRight >= BUBBLE_W + 10
          ? "right"
          : myTop > 190
            ? "above"
            : "below";
  const sideways = side === "left" || side === "right";
  const bubbleLeft = sideways
    ? side === "right"
      ? WIDTH * 0.84 + 14
      : WIDTH * 0.16 - 14 - BUBBLE_W
    : Math.min(Math.max(WIDTH / 2 - BUBBLE_W / 2, MARGIN - myLeft), vw - MARGIN - myLeft - BUBBLE_W);
  const bubbleTop = Math.min(Math.max(FACE_Y - 22, MARGIN - myTop), vh - MARGIN - myTop - BUBBLE_H);

  /* How much smaller (or larger) he is drawn than his full size: in his bar, in the chat (its header seat, or the middle
     of the empty chat), out on the page; picked up, full size, except while still over the open chat. */
  const boxScale =
    lifting && !(overChat && (perch || inChat))
      ? STD_K
      : perch && perchKind.current === "hello"
        ? HELLO_K
        : perch || inChat
          ? mascot === "iris" ? 0.62 : HOME_K
          : home
            ? BAR_K
            : STD_K;
  return (
    <>
    {barGhost && !open && (
      /* While the bar is dragged: where it will settle when let go, the nearest of its three places. */
      <div
        aria-hidden
        style={{
          position: "fixed",
          left: barGhost.left,
          bottom: barGhost.bottom,
          width: barGhost.width,
          height: DOCK_H,
          zIndex: 58,
          borderRadius: 16,
          border: "1.5px dashed var(--color-iris-400)",
          background: "color-mix(in srgb, var(--color-iris-50) 70%, transparent)",
          pointerEvents: "none",
          transition: "left 160ms ease-out",
        }}
      />
    )}
    {dock && !open && (
      <AgentDock
        dock={dock}
        home={home && !hole}
        draft={draft}
        onDraft={setDraft}
        onSend={sendDraft}
        inputRef={inputRef}
        canListen={canListen}
        listening={listening}
        heard={heard}
        note={voiceNote}
        onMic={toggleMic}
        onCallHome={() => goHome("portal")}
        name={name}
        grip={grip}
        moving={barMoving}
        threadTitle={threadTitle}
        onOpenChat={() => openChat()}
      />
    )}
    <div
      ref={box}
      style={{
        position: "fixed",
        right: drawn.right,
        bottom: drawn.bottom,
        zIndex: 60,
        width: WIDTH,
        height: SIZE,
        /* Standing in the middle of the empty chat he is drawn larger than in his seats (Ashish, 29 Nov: "when in center
           the size should be bigger") */
        /* In the chat header's seat Iris (drawn larger than the others) is smaller than in her bar (Ashish, 29 Nov: "when
           iris arrives here the size needs to be a bit smaller") */
        transform: `scale(${boxScale})`,
        transformOrigin: `50% ${FEET_Y * 100}%`,
        transition: lifting ? "none" : "transform 160ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onPointerDown={(e) => {
        if (askTimer.current) clearTimeout(askTimer.current);
        setBubble(null);
        setHover(false);
        press.current = home || perch ? { x: e.clientX, y: e.clientY } : null;
        /* Where he is pressed counts at once: pressed in the open chat, he keeps his chat size if picked up (it was
           learnt only as the pointer moved, so a click there with a little shake shrank him while he waved: Ashish,
           30 Nov, "anytime the video is trigered, the video size is shrinking") */
        if (open && (perchRef.current || inChat)) {
          const inChatNow = overChatAt(e.clientX, e.clientY);
          overChatRef.current = inChatNow;
          setOverChat(inChatNow);
        }
      }}
      onPointerMove={(e) => {
        if (open && (perchRef.current || inChat)) {
          const inChatNow = overChatAt(e.clientX, e.clientY);
          if (inChatNow !== overChatRef.current) {
            overChatRef.current = inChatNow;
            setOverChat(inChatNow);
          }
        }
        const p = press.current;
        if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) { // a click's shake isn't a pick-up
          press.current = null;
          if (liftTimer.current) clearTimeout(liftTimer.current);
          setLifting(true);
        }
      }}
      onPointerUp={() => {
        press.current = null;
        if (!lifting) return;
        /* Let go inside the open chat: back to his chat size at once (he walks back to his place at it) */
        if (overChatRef.current && (perchRef.current || inChat)) {
          if (liftTimer.current) clearTimeout(liftTimer.current);
          setLifting(false);
          return;
        }
        if (liftTimer.current) clearTimeout(liftTimer.current);
        liftTimer.current = setTimeout(() => setLifting(false), 2600); // only nudged: back to his small self
      }}
      onPointerCancel={() => {
        press.current = null;
      }}
      onPointerEnter={showActions}
      onPointerLeave={hideActions}
      onFocus={showActions}
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget as Node | null)) hideActions();
      }}
    >
      {(hover || listening || voiceNote) && !bubble && !(home && dock && !open) && !perch && (
        <AtlasActions
          name={name}
          place={myTop > 56 ? "above" : "below"}
          canListen={canListen}
          listening={listening}
          heard={heard}
          note={voiceNote}
          onChat={() => {
            setHover(false);
            openChat();
          }}
          onMic={toggleMic}
          onHome={
            home || perch
              ? undefined
              : () => {
                  setHover(false);
                  if (open && leftSeat) window.dispatchEvent(new CustomEvent("atlas:seat-call"));
                  else goHome("portal");
                }
          }
        />
      )}
      {bubble && (
        <AtlasBubble
          name={name}
          refEl={bubbleEl}
          subject={bubble.subject}
          answer={bubble.answer}
          thinking={bubble.phase === "thinking"}
          side={side}
          left={bubbleLeft}
          top={bubbleTop}
          onOpenChat={() => {
            setBubble(null);
            openChat();
          }}
          onClose={() => setBubble(null)}
        />
      )}
      {/* The portal on the floor at his feet: it opens, he sinks into it (or rises out of it), and it closes. */}
      {warp && <AtlasPortal key={`floor-${warp}`} phase={warp} part="floor" />}
      {/* The wormhole: a swirl of iris that opens around him, spins while he is pulled in (or thrown out), and closes. */}
      {hole && (
        <span
          key={hole}
          aria-hidden="true"
          className={hole === "out" ? "atlas-hole-out" : "atlas-hole-in"}
          style={{
            position: "absolute",
            left: WIDTH / 2 - HOLE_D / 2,
            top: SIZE * 0.5 - HOLE_D / 2,
            width: HOLE_D,
            height: HOLE_D,
            pointerEvents: "none",
          }}
        >
          <span
            className="atlas-hole-swirl"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #12051f 0 14%, transparent 40%), conic-gradient(from 0deg, var(--color-iris-950, #2e1065), var(--color-iris-500, #8b5cf6), var(--color-iris-200, #ddd6fe), var(--color-iris-700, #6d28d9), var(--color-iris-950, #2e1065), var(--color-iris-400, #a78bfa), var(--color-iris-100, #ede9fe), var(--color-iris-800, #5b21b6), var(--color-iris-950, #2e1065))",
              WebkitMaskImage: "radial-gradient(circle, #000 46%, transparent 70%)",
              maskImage: "radial-gradient(circle, #000 46%, transparent 70%)",
            }}
          />
        </span>
      )}
      {/* Cut off at the portal's line while he goes through it, so he sinks into the floor rather than shrinking. */}
      <div style={{ position: "absolute", inset: 0, ...(warp ? { clipPath: `inset(-60% -60% ${(1 - FEET_Y) * 100}% -60%)` } : {}) }}>
        {/* He stands straight while he asks: the curious tilt leaned his whole body (Ashish, 26 Nov: "why is it not
            standing straight when the popover apears"). */}
        <div
          className={
            hole === "out"
              ? "atlas-hole-pull"
              : hole === "in"
                ? "atlas-hole-throw"
                : warp === "out"
                  ? "atlas-warp-sink"
                  : warp === "in"
                    ? "atlas-warp-rise"
                    : undefined
          }
          style={{
            position: "absolute",
            inset: 0,
            /* A drop shadow under him, like the bubble's, so he stands on the page (Ashish, 26 Nov). Not in the chat's
               header: on its plain white it read as a grey haze round him, so there he keeps only the soft floor shadow
               under his feet (28 Nov: "the background shadow of mercer is not looking good"; picked A, floor shadow
               only, over no shadow at all). */
            /* Christy's pale cream read as sitting in a grey cloud with it: hers is a lighter, closer one (Ashish, 30 Nov:
               "The drop shadow is too much") */
            filter: perch
              ? "none"
              : mascot === "christy"
                ? "drop-shadow(0 5px 6px rgba(10,24,48,0.10)) drop-shadow(0 1px 2px rgba(10,24,48,0.06))"
                : "drop-shadow(0 12px 14px rgba(10,24,48,0.22)) drop-shadow(0 2px 3px rgba(10,24,48,0.12))",
          }}
        >
          <GlobeMascot
            variant="full"
            size={SIZE}
            interactive
            inspecting={
              (typing && open) ||
              /* Looking at what she was dropped on, Iris takes out her phone (Ashish, 29 Nov: "when dropped the phone
                 animation is not coming up") */
              bubble?.phase === "thinking" ||
              (home && draft.trim().length > 0)
            }
            alt={
              home
                ? `${name}, at home in ${she ? "her" : "his"} bar. Click to wave; drag ${she ? "her" : "him"} out anywhere`
                : `${name}. Click to wave; drag ${she ? "her" : "him"} anywhere`
            }
            mascot={mascot}
            onSettle={settle}
            drawScale={boxScale}
            /* Dropped inside the open chat (not in his seat): he walks back to his place there instead of staying on
               top of the conversation (Ashish, 29 Nov: "in situations like these the agent should walk back to its
               position") */
            walkHomeIf={(dx, dy) => {
              /* Only when dropped on the empty chat's greeting and suggestions: elsewhere in the chat he stays where he
                 is put, as on the page, with the header's "Call home" chip to bring him back (Ashish, 29 Nov: "why am I
                 not able to drag below in the chat box"; picked "stay where dropped") */
              if (!open || !perchRef.current) return false;
              const hello = document.querySelector<HTMLElement>("[data-atlas-hello]")?.parentElement;
              const r = hello?.getBoundingClientRect();
              if (!r || r.width < 4) return false;
              const fx = window.innerWidth - perchRef.current.right - WIDTH / 2 + dx;
              const fy = window.innerHeight - perchRef.current.bottom - SIZE * (1 - FEET_Y) + dy - SIZE * 0.3;
              return fx >= r.left && fx <= r.right && fy >= r.top && fy <= r.bottom;
            }}
            balance={balance.n}
            balanceTo={balance.to}
          />
        </div>
      </div>
      {/* The portal's fog rolls up in front of him. */}
      {warp && <AtlasPortal key={`fog-${warp}`} phase={warp} part="fog" />}
    </div>
    </>
  );
}

/**
 * The teleport portal (Ashish, 27 Nov: "the portal should look very realistic with cloudy fog"). On the floor at his
 * feet, seen at an angle: a dark well with a bright iris rim, a swirl of iris turning in it, and a disc of cloudy
 * fog (real fractal noise, slowly churning) over it; from it, soft puffs of fog roll up around him and thin out.
 * `floor` draws behind him, `fog` in front of him.
 */
function AtlasPortal({ phase, part }: { phase: "out" | "in"; part: "floor" | "fog" }) {
  const id = useId().replace(/:/g, "");
  const D = PORTAL_W;
  const box = { position: "absolute" as const, left: WIDTH / 2 - D / 2, top: SIZE * FEET_Y - D / 2, width: D, height: D, pointerEvents: "none" as const };
  if (part === "fog")
    return (
      <span aria-hidden="true" className={phase === "out" ? "atlas-portal-out" : "atlas-portal-in"} style={box}>
        {[
          { x: 0.22, s: 0.5, d: 0, dx: -10 },
          { x: 0.5, s: 0.62, d: 30, dx: 2 },
          { x: 0.76, s: 0.5, d: 60, dx: 10 },
          { x: 0.36, s: 0.42, d: 90, dx: -6 },
          { x: 0.64, s: 0.44, d: 120, dx: 7 },
        ].map((p, i) => (
          <span
            key={i}
            className="atlas-fog-puff"
            style={{
              position: "absolute",
              left: D * p.x - (D * p.s) / 2,
              top: D / 2 - (D * p.s) / 2,
              width: D * p.s,
              height: D * p.s * 0.8,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 50% 55%, rgba(245,243,255,0.85) 0%, color-mix(in srgb, var(--color-iris-200, #ddd6fe) 60%, transparent) 38%, transparent 70%)",
              filter: "blur(5px)",
              animationDelay: `${p.d}ms`,
              ["--dx" as string]: `${p.dx}px`,
            }}
          />
        ))}
      </span>
    );
  return (
    <span aria-hidden="true" className={phase === "out" ? "atlas-portal-out" : "atlas-portal-in"} style={box}>
      {/* everything on the floor, seen at an angle */}
      <span style={{ position: "absolute", inset: 0, transform: "scaleY(0.3)" }}>
        {/* the glow it throws on the floor */}
        <span
          style={{
            position: "absolute",
            inset: "-18%",
            borderRadius: "50%",
            background: "radial-gradient(circle, color-mix(in srgb, var(--color-iris-400, #a78bfa) 45%, transparent) 0%, transparent 68%)",
            filter: "blur(6px)",
          }}
        />
        {/* the swirl turning in it */}
        <span
          className="atlas-portal-swirl"
          style={{
            position: "absolute",
            inset: "4%",
            borderRadius: "50%",
            background:
              "conic-gradient(from 0deg, #1a0838, var(--color-iris-600, #7c3aed), #2a0f55, var(--color-iris-300, #c4b5fd), #1a0838, var(--color-iris-500, #8b5cf6), #12052a, var(--color-iris-200, #ddd6fe), #1a0838)",
            WebkitMaskImage: "radial-gradient(circle, #000 52%, transparent 71%)",
            maskImage: "radial-gradient(circle, #000 52%, transparent 71%)",
          }}
        />
        {/* cloudy fog over it: fractal noise, slowly churning, thickest at the rim */}
        <svg className="atlas-portal-fogdisc" viewBox="0 0 100 100" style={{ position: "absolute", inset: "-14%", width: "128%", height: "128%", overflow: "visible" }}>
          <defs>
            <filter id={`${id}-fog`} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={4} seed={11}>
                <animate attributeName="baseFrequency" dur="2.2s" values="0.045;0.06;0.045" repeatCount="indefinite" />
              </feTurbulence>
              <feColorMatrix type="matrix" values="0 0 0 0 0.93  0 0 0 0 0.9  0 0 0 0 1  0 0 0 1.7 -0.62" />
              <feGaussianBlur stdDeviation="0.6" />
            </filter>
            <radialGradient id={`${id}-ring`}>
              <stop offset="0.28" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.62" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id={`${id}-mask`}>
              <circle cx="50" cy="50" r="50" fill={`url(#${id}-ring)`} />
            </mask>
          </defs>
          <rect x="0" y="0" width="100" height="100" filter={`url(#${id}-fog)`} mask={`url(#${id}-mask)`} />
        </svg>
        {/* the dark well in the middle, and the bright rim round it */}
        <span
          style={{
            position: "absolute",
            inset: "20%",
            borderRadius: "50%",
            background: "radial-gradient(circle, #07010f 0%, #160632 46%, color-mix(in srgb, #160632 40%, transparent) 70%, transparent 74%)",
          }}
        />
        <span
          style={{
            position: "absolute",
            inset: "5%",
            borderRadius: "50%",
            boxShadow:
              "inset 0 0 10px 2px color-mix(in srgb, var(--color-iris-300, #c4b5fd) 70%, transparent), 0 0 14px 3px color-mix(in srgb, var(--color-iris-400, #a78bfa) 50%, transparent)",
          }}
        />
      </span>
    </span>
  );
}

/**
 * Atlas's home: a white bar floating at the bottom of the page (Ashish, 27 Nov: "keep it white"; a dark version was
 * tried and taken back: "no don't make it dark themese"). He stands in the seat at its left end (his figure is the
 * roaming one, drawn over the seat); beside him, "Ask Atlas anything" — typing and Enter opens the chat and asks it —
 * then the mic (where the browser can listen) and send. A press anywhere on the bar puts the cursor in the field.
 * While he is out on the page the seat shows a "Call home" chip with his icon: a click calls him home.
 */
/** The bar's grip: pointer and keyboard handlers that move the bar. */
type GripHandlers = {
  onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerCancel: () => void;
  onDoubleClick: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
};

function AgentDock({
  dock,
  home,
  draft,
  onDraft,
  onSend,
  inputRef,
  canListen,
  listening,
  heard,
  note,
  onMic,
  onCallHome,
  name,
  grip,
  moving,
  threadTitle,
  onOpenChat,
  inline = false,
  seat,
}: {
  /** DS port: laid out in flow (the standalone AgentAskBar) rather than fixed at `dock`. */
  inline?: boolean;
  /** DS port: what stands in the seat at the bar's left end when the roaming mascot is not drawn over it. */
  seat?: React.ReactNode;
  name: string;
  grip: GripHandlers;
  moving: boolean;
  /** The first line of the conversation waiting in the chat (minimized), or null. */
  threadTitle: string | null;
  onOpenChat: () => void;
  dock: Dock;
  home: boolean;
  draft: string;
  onDraft: (v: string) => void;
  onSend: () => void;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  canListen: boolean;
  listening: boolean;
  heard: string;
  note: string | null;
  onMic: () => void;
  onCallHome: () => void;
}) {
  const LIGHT_HOVER =
    "transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-iris-400)]";
  const iconBtn = `grid size-8 shrink-0 place-items-center rounded-[8px] ${LIGHT_HOVER}`;
  /* At rest: no ring and no border, a fuller drop shadow so the bar stands off the page (28 Nov: "remove the ring when
     not in focus. make the drop shadow to allow the better visibility of the chat box"). With focus: a thin purple
     border and a light purple halo (28 Nov: "ony on focus show the border. also keep the border width less"). */
  const [focused, setFocused] = useState(false);
  /* The field fits its text: one line to start, taller line by line, scrolling past five. */
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, FIELD_MAX_H)}px`;
    el.style.overflowY = el.scrollHeight > FIELD_MAX_H ? "auto" : "hidden";
  }, [draft, heard, listening, inputRef]);
  const SHADOW = (ring: number) =>
    `0 0 0 ${ring}px color-mix(in srgb, var(--color-iris-300, #c4b5fd) 45%, transparent), 0 16px 36px -8px rgba(10,24,48,0.30), 0 4px 12px -2px rgba(10,24,48,0.16)`;
  return (
    <div
      role="region"
      aria-label={name}
      className="atlas-dock-in"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button, input, textarea")) return;
        e.preventDefault();
        inputRef.current?.focus();
      }}
      /* The border and halo are the field's: not for the grip or the bar's buttons, which have their own focus ring. */
      onFocus={(e) => setFocused((e.target as Element) === inputRef.current)}
      onBlur={(e) => {
        if (e.relatedTarget !== inputRef.current) setFocused(false);
      }}
      style={{
        ...(inline ? { position: "relative" as const, maxWidth: "100%" } : { position: "fixed" as const, left: dock.left, bottom: dock.bottom }),
        width: dock.width,
        minHeight: DOCK_H, // grows upward as the question gets longer (28 Nov: "the chat box height should change when pressed enter")
        zIndex: 59,
        display: "flex",
        alignItems: "flex-end",
        gap: 4,
        paddingRight: 8,
        borderRadius: 16,
        cursor: "text",
        color: "var(--text-primary)",
        background: "var(--surface-base)",
        border: `1px solid ${focused ? "var(--color-iris-500)" : "transparent"}`,
        boxShadow: SHADOW(focused ? 4 : 0),
        transition: "border-color 150ms ease-out, box-shadow 150ms ease-out",
      }}
    >
      {/* No tinted corner and no line: one plain bar, the agent sitting at its end (Ashish, 1 Dec: "the division is not supposed to
          be shown"; undoes 30 Nov's "divide this into two"). */}
      <div style={{ position: "relative", width: home ? seatW(name) : CHIP_W, height: DOCK_H - 2, flexShrink: 0, marginLeft: 6, marginRight: 10 }}>
        {home && seat && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{seat}</div>}
        {!home && (
          /* While he's out: a small chip, his ringed-globe icon and what a click does (Ashish, 27 Nov: "use a better UI
             on this"; picked over an empty dashed seat). It calls him home through the wormhole. */
          <button
            type="button"
            aria-label={`Call ${name} home`}
            title={`Call ${name} home`}
            onClick={onCallHome}
            className={`absolute inset-y-[7px] left-2 right-1 flex items-center justify-center gap-1.5 rounded-[10px] border text-[12px] font-medium ${LIGHT_HOVER}`}
            style={{ cursor: "pointer", borderColor: "var(--border-light)", color: "var(--text-secondary)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- the agent's own mark, a small PNG */}
            <ArrowUUpLeft size={16} weight="bold" aria-hidden="true" />
            Call home
          </button>
        )}
      </div>
      {/* Enter starts a new line and the bar grows with the question, up to five lines, then scrolls (Ashish, 28 Nov:
          "the chat box height should change when pressed enter"); Cmd/Ctrl+Enter or the send button sends it. */}
      <textarea
        ref={inputRef}
        rows={1}
        value={listening ? heard : draft}
        readOnly={listening}
        onChange={(e) => onDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.nativeEvent.isComposing) {
            e.preventDefault();
            onSend();
          } else if (e.key === "Escape") {
            onDraft("");
            e.currentTarget.blur();
          }
        }}
        placeholder={note ?? (listening ? "Listening…" : `Ask ${name} anything`)}
        aria-label={`Ask ${name}`}
        aria-keyshortcuts="Meta+Enter Control+Enter"
        className="min-w-0 flex-1 resize-none bg-transparent text-[14px] outline-none placeholder:text-[var(--text-secondary)]"
        style={{ color: "inherit", caretColor: "var(--color-iris-500)", lineHeight: "20px", padding: "11px 0", maxHeight: FIELD_MAX_H }}
      />
      {canListen && (
        <button
          type="button"
          aria-label={listening ? "Stop listening" : `Talk to ${name}`}
          aria-pressed={listening}
          onClick={onMic}
          className={`${iconBtn} mb-[5px] ${listening ? "atlas-listening" : ""}`}
          style={listening ? { background: "var(--color-iris-500)", color: "white" } : { color: "var(--text-secondary)" }}
        >
          <Microphone size={16} weight={listening ? "fill" : "regular"} />
        </button>
      )}
      {/* The portal's own send button, as in the chat panel: the ghost icon button (no fill: Ashish, 30 Nov, "remvoe the container fill in the send icon") with the send (plane) icon, disabled until something
          is typed (Ashish, 30 Nov: "make it our icon button style. keep disabled untill user starts to type"). */}
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Send to ${name}`}
        title="Send (⌘↵ / Ctrl+Enter)"
        onClick={onSend}
        disabled={draft.trim().length === 0}
        className="mb-[6px] size-[30px] shrink-0 rounded-[8px]"
        /* blue once there is something to send, the plain text colour while disabled (Ashish, 30 Nov: "enabled version
           should be blue icon") */
        style={{ color: draft.trim().length ? "var(--color-blue-600)" : "var(--text-primary)" }}
      >
        <PaperPlaneRight size={15} weight="fill" />
      </Button>
      {/* The chat opened up from the bar (Ashish, 28 Nov: "option to allow expand the existing chat"): back to the
          conversation if one is waiting there (a dot says so), else a fresh one. Only this here; the chat history is in
          the chat's options menu ("keep only expand here. move history in options"). */}
      <span aria-hidden="true" className="mb-[13px] h-[18px] w-px shrink-0" style={{ background: "var(--border-light)" }} />
      <button
        type="button"
        onClick={onOpenChat}
        aria-label={threadTitle ? "Open your chat" : `Open the chat with ${name}`}
        title={threadTitle ? `Back to your chat: ${threadTitle}` : `Open the chat with ${name}`}
        className={`${iconBtn} relative mb-[5px]`}
        style={{ color: "var(--text-secondary)" }}
      >
        <ArrowsOutSimple size={16} />
        {threadTitle && (
          <span
            aria-hidden="true"
            className="absolute right-[5px] top-[5px] size-[7px] rounded-full"
            style={{ background: "var(--color-iris-500)", boxShadow: "0 0 0 2px var(--surface-base)" }}
          />
        )}
      </button>
      {/* The grip at the bar's right end (Ashish, 29 Nov: "keep drag on the rightest") */}
      <button
        type="button"
        aria-label={`Move ${name}'s bar to the left, centre or right`}
        title="Drag it to the left, centre or right · double-click to centre it"
        {...grip}
        className={`mb-[7px] grid h-[30px] w-[14px] shrink-0 place-items-center rounded-[6px] ${LIGHT_HOVER}`}
        style={{ cursor: moving ? "grabbing" : "grab", touchAction: "none", color: "var(--text-secondary)" }}
      >
        <DotsSixVertical size={14} weight="bold" />
      </button>
    </div>
  );
}

/**
 * The ways to talk to Atlas, over his head on hover or focus (under him only at the very top of the window): one dark
 * tooltip-style pill with two white icons — chat (opens the chat) and mic (he listens) — and a small caret to him
 * (Ashish, 26 Nov: "use on tooltip like UI with two icons and the background should be dark on these with white
 * icons"). While he listens the mic lights up in iris and what he hears shows in a second dark line over the pill.
 */
function AtlasActions({
  name,
  place,
  canListen,
  listening,
  heard,
  note,
  onChat,
  onMic,
  onHome,
}: {
  /** Out on the page (not in a seat): a third button calls him home */
  onHome?: () => void;
  place: "above" | "below";
  canListen: boolean;
  listening: boolean;
  heard: string;
  note: string | null;
  onChat: () => void;
  onMic: () => void;
  name: string;
}) {
  const B = 30; // each icon button
  const n = (canListen ? 2 : 1) + (onHome ? 1 : 0);
  const pillW = n * B + (n - 1) * 2 + 8;
  const dark = {
    background: "var(--surface-inverse)",
    color: "var(--surface-inverse-foreground)",
    boxShadow: "0 8px 22px -8px color-mix(in srgb, var(--surface-inverse) 55%, transparent)",
  } as const;
  const say = note ?? (listening ? heard || "Listening…" : null);
  const iconBtn = "grid place-items-center rounded-[8px] transition-colors hover:bg-[color-mix(in_srgb,var(--surface-inverse-foreground)_14%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-iris-300)]";
  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className="atlas-bubble-in"
      style={{ position: "absolute", left: WIDTH / 2 - pillW / 2, ...(place === "above" ? { bottom: SIZE + 8 } : { top: SIZE + 12 }), width: pillW }}
    >
      <div className="relative flex items-center gap-0.5 rounded-[10px] p-1" style={dark}>
        <button type="button" aria-label={`Chat with ${name}`} title={`Chat with ${name}`} onClick={onChat} className={iconBtn} style={{ width: B, height: B, color: "inherit" }}>
          <ChatCircleDots size={17} weight="bold" />
        </button>
        {canListen && (
          <button
            type="button"
            aria-label={listening ? "Stop listening" : `Talk to ${name}`}
            aria-pressed={listening}
            title={listening ? "Stop listening" : `Talk to ${name}`}
            onClick={onMic}
            className={`${iconBtn}${listening ? " atlas-listening" : ""}`}
            style={{ width: B, height: B, color: "inherit", ...(listening ? { background: "var(--color-iris-600)" } : {}) }}
          >
            <Microphone size={17} weight={listening ? "fill" : "bold"} />
          </button>
        )}
        {onHome && (
          /* Home from here too (Ashish, 29 Nov: "lets add return home icon here as well") */
          <button type="button" aria-label={`Call ${name} home`} title={`Call ${name} home`} onClick={onHome} className={iconBtn} style={{ width: B, height: B, color: "inherit" }}>
            <ArrowUUpLeft size={17} weight="bold" />
          </button>
        )}
        {/* The caret, pointing at him. */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: pillW / 2 - 5,
            ...(place === "above" ? { bottom: -5 } : { top: -5 }),
            width: 10,
            height: 10,
            transform: "rotate(45deg)",
            borderRadius: 2,
            background: "var(--surface-inverse)",
          }}
        />
      </div>
      {say && (
        <p
          aria-live="polite"
          style={{
            position: "absolute",
            ...(place === "above" ? { bottom: B + 16 } : { top: B + 16 }),
            left: pillW / 2 - 100,
            width: 200,
            padding: "6px 10px",
            borderRadius: 10,
            fontSize: 12,
            lineHeight: 1.4,
            textAlign: "center",
            ...dark,
          }}
        >
          {say}
        </p>
      )}
    </div>
  );
}

/* Hover and keyboard focus on the dark bubble and pill: a lighter wash of the light text, an iris ring. */
const DARK_HOVER =
  "transition-colors hover:bg-[color-mix(in_srgb,var(--surface-inverse-foreground)_18%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-iris-300)]";

/**
 * Atlas's question bubble: dark like the tooltip pill over his head, a drop shadow and no outline, and no pointer — it
 * sits level with his face, a hand's width off it. AiStar and Phosphor icons on the inverse surface tokens; a candidate
 * for the design system as a "mascot callout". It ends with a way into the chat for anything else, which is the chat's
 * door now that Fossil has no rail.
 */
function AtlasBubble({
  name,
  refEl,
  subject,
  answer,
  thinking,
  side,
  left,
  top,
  onOpenChat,
  onClose,
  inline = false,
}: {
  /** DS port: laid out where it is put (the standalone AgentExplainPopover) instead of beside the mascot. */
  inline?: boolean;
  refEl: React.RefObject<HTMLDivElement | null>;
  subject: string;
  answer: string;
  thinking: boolean;
  side: "right" | "left" | "above" | "below";
  left: number;
  top: number;
  onOpenChat: () => void;
  onClose: () => void;
  name: string;
}) {
  const sideways = side === "left" || side === "right";
  return (
    <div
      ref={refEl}
      role="dialog"
      aria-label={`${name} asks about ${subject}`}
      onPointerDown={(e) => e.stopPropagation()}
      className="atlas-bubble-in"
      style={{
        position: inline ? "relative" : "absolute",
        left,
        ...(sideways ? { top } : side === "below" ? { top: SIZE + 10 } : { bottom: SIZE + 10 }),
        width: BUBBLE_W,
        padding: "10px 12px 10px",
        borderRadius: 16,
        /* Dark, like the chat and mic pill over his head (Ashish, 26 Nov: "give, dark tooltip like background on this as
           well"). No outline, a drop shadow (26 Nov: "remove the outline from it, I wanted drop shadow"). */
        color: "var(--surface-inverse-foreground)",
        background: "var(--surface-inverse)",
        boxShadow: "0 12px 32px -8px rgba(10,24,48,0.32), 0 2px 6px rgba(10,24,48,0.12)",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 500 }}>
          <AiStar size={14} />
          {name}
        </span>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className={`-mr-1 grid size-6 place-items-center rounded-[8px] ${DARK_HOVER}`}
          style={{ color: "color-mix(in srgb, var(--surface-inverse-foreground) 70%, transparent)" }}
        >
          <X size={14} weight="bold" />
        </button>
      </div>
      {thinking ? (
        <p className="mt-1.5 flex items-center gap-2" style={{ fontSize: 13.5, lineHeight: 1.45, fontWeight: 500 }} aria-live="polite">
          Looking at {subject}
          <span className="flex items-center gap-1" aria-label="Thinking">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 rounded-full"
                style={{ background: "var(--color-iris-300)", animation: `chat-typing 1s ${i * 0.15}s infinite ease-in-out` }}
              />
            ))}
          </span>
        </p>
      ) : (
      <>
      {/* the answer first, then the follow-ups */}
      <p className="mt-1.5" style={{ fontSize: 13.5, lineHeight: 1.45, fontWeight: 500 }}>
        {answer}
      </p>
      {/* One way on (Ashish, 29 Nov: "no need for two questions"): a follow-up in the chat */}
      <div className="mt-2.5 flex flex-col">
        <button
          type="button"
          onClick={onOpenChat}
          className={`flex min-h-[36px] w-full items-center gap-2 rounded-[12px] py-1.5 pl-3 pr-3 text-left text-[12.5px] ${DARK_HOVER}`}
          style={{ background: "color-mix(in srgb, var(--surface-inverse-foreground) 10%, transparent)", color: "inherit" }}
        >
          <ChatText size={14} className="shrink-0" />
          Ask {name} a follow-up
        </button>
      </div>
      </>
      )}
    </div>
  );
}

/* ── DS port: the bar and the callout on their own ──────────────────────────────────────────────────────────────────
   In the portal both live inside FloatingAtlas (the bar is placed by the page area, the callout beside the walking
   mascot). These wrap the same AgentDock and AtlasBubble markup so a page can use them without the roaming mascot. */

export interface AgentAskBarProps {
  /** The agent's name ("Ask {agentName} anything"). */
  agentName: string;
  /** Called with the question (Cmd / Ctrl + Enter or send). */
  onSend: (text: string) => void;
  /** Opens the chat (the expand button). */
  onExpand: () => void;
  /** The first line of a conversation waiting in the chat: a dot on expand. */
  threadTitle?: string | null;
  /** What stands in the seat at the left: an AgentMascot. */
  mascot?: Mascot;
  /** Where the bar rests. Controlled with `onPlacementChange`; default "centre". */
  placement?: BarSpot;
  onPlacementChange?: (p: BarSpot) => void;
  /** Pin to the bottom of the page area (as in the portal). Default false: in flow. */
  isFixed?: boolean;
  /** Bar width. Default 470. */
  width?: number;
}

/** The agent's floating ask bar: mascot seat, a field that grows to five lines, mic (browser speech), send, expand, grip. */
export function AgentAskBar({ agentName, onSend, onExpand, threadTitle = null, mascot, placement = "centre", onPlacementChange, isFixed = false, width = DOCK_W }: AgentAskBarProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const [canListen, setCanListen] = useState(false);
  useEffect(() => setCanListen(recognizer() !== null), []);
  const send = (text = draft) => {
    const q = text.trim();
    if (!q) return;
    onSend(q);
    setDraft("");
  };
  const toggleMic = () => {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const R = recognizer();
    if (!R) return;
    const r = new R();
    r.lang = "en-US";
    r.interimResults = true;
    r.maxAlternatives = 1;
    let said = "";
    r.onresult = (e) => {
      said = Array.from(e.results).map((x) => x[0].transcript).join(" ");
      setHeard(said);
    };
    r.onerror = (e) => setNote(e.error === "not-allowed" ? "Microphone access is off for this site." : null);
    r.onend = () => {
      setListening(false);
      setHeard("");
      if (said.trim()) send(said);
    };
    rec.current = r;
    setNote(null);
    setListening(true);
    r.start();
  };
  const spots = BAR_SPOTS;
  const go = (d: -1 | 1) => {
    const i = spots.indexOf(placement);
    const next = spots[Math.max(0, Math.min(spots.length - 1, i + d))];
    if (next !== placement) onPlacementChange?.(next);
  };
  const drag = useRef<number | null>(null);
  const [moving, setMoving] = useState(false);
  const grip: GripHandlers = {
    onPointerDown: (e) => {
      drag.current = e.clientX;
      setMoving(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e) => {
      if (drag.current == null) return;
      const third = window.innerWidth / 3;
      const next: BarSpot = e.clientX < third ? "left" : e.clientX > third * 2 ? "right" : "centre";
      if (next !== placement) onPlacementChange?.(next);
    },
    onPointerUp: (e) => {
      drag.current = null;
      setMoving(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    },
    onPointerCancel: () => {
      drag.current = null;
      setMoving(false);
    },
    onDoubleClick: () => onPlacementChange?.("centre"),
    onKeyDown: (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
    },
  };
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const left = placement === "left" ? MARGIN : placement === "right" ? vw - width - MARGIN : (vw - width) / 2;
  return (
    <AgentDock
      inline={!isFixed}
      dock={{ left, width, bottom: DOCK_BOTTOM }}
      home
      draft={draft}
      onDraft={setDraft}
      onSend={() => send()}
      inputRef={inputRef}
      canListen={canListen}
      listening={listening}
      heard={heard}
      note={note}
      onMic={toggleMic}
      onCallHome={() => {}}
      name={agentName}
      grip={grip}
      moving={moving}
      threadTitle={threadTitle}
      onOpenChat={onExpand}
      seat={mascot ? <GlobeMascot mascot={mascot} variant="full" size={Math.round(SIZE * BAR_K)} /> : undefined}
    />
  );
}

export interface AgentExplainPopoverProps {
  /** The agent's name: the callout's heading and "Ask {agentName} a follow-up". */
  agentName: string;
  /** What is explained ("{agentName} asks about {subject}", and "Looking at {subject}" while thinking). */
  subject: string;
  /** The answer. */
  answer: string;
  /** Show the thinking line first, for this long (ms). Default 1500 (the portal's THINK_MS); 0 skips it. */
  thinkMs?: number;
  /** "Ask {agentName} a follow-up". */
  onFollowUp: () => void;
  /** The trigger's label. Default "Explain". */
  triggerLabel?: string;
}

/** An "Explain" button that opens the agent's dark callout (the portal's AtlasBubble) under it. Escape or close dismisses it. */
export function AgentExplainPopover({ agentName, subject, answer, thinkMs = THINK_MS, onFollowUp, triggerLabel = "Explain" }: AgentExplainPopoverProps) {
  const [open, setOpen] = useState(false);
  const [thinking, setThinking] = useState(false);
  const refEl = useRef<HTMLDivElement | null>(null);
  const btn = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!open) return;
    setThinking(thinkMs > 0);
    const t = thinkMs > 0 ? setTimeout(() => setThinking(false), thinkMs) : undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!refEl.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      if (t) clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open, thinkMs]);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <Button ref={btn} variant="outline" size="sm" iconLeft={<AiStar size={14} />} aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen((v) => !v)}>
        {triggerLabel}
      </Button>
      {open && (
        <span style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, zIndex: 60 }}>
          <AtlasBubble
            inline
            name={agentName}
            refEl={refEl}
            subject={subject}
            answer={answer}
            thinking={thinking}
            side="right"
            left={0}
            top={0}
            onOpenChat={() => {
              setOpen(false);
              onFollowUp();
            }}
            onClose={() => {
              setOpen(false);
              btn.current?.focus();
            }}
          />
        </span>
      )}
    </span>
  );
}
