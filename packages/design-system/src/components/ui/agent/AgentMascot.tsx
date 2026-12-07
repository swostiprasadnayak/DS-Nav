"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
/* DS port: the portal's per-company switches (atlasAssets.ts) become props / constants. Every mascot is on, as in the
   portal outside Fossil; whether Atlas wears his watch is the `wearsWatch` prop. */
const usesAtlasV2 = () => true;
const usesMercerMascot = () => true;
const usesIrisMascot = () => true;
const usesChristyMascot = () => true;
/** DS port: where every mascot under it finds its sprites, and whether Atlas wears his watch (props on AgentMascot win). */
export const AgentMascotAssets = createContext<{ assetBase: string; wearsWatch: boolean }>({ assetBase: "/mascot", wearsWatch: false });
/** Rewrites the portal's "/mascot/…" asset paths onto `assetBase`. */
function rebase<T extends Record<string, unknown>>(src: T, base: string): T {
  if (base === "/mascot") return src;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(src)) out[k] = typeof v === "string" && v.startsWith("/mascot") ? base + v.slice("/mascot".length) : v;
  return out as T;
}

/**
 * Atlas's mascot: the purple plush globe, rendered in Blender
 * (`design/mascot/build_globe_mascot.py --ui` and `--lift` in the shaw-npd-npi repo).
 *
 * Two forms, transparent WebP in `public/mascot`:
 *  - "face": the globe alone, round — for marks beside a name (rail, header,
 *    KPI card), where legs and arms would be smaller than a pixel.
 *  - "full": the whole mascot standing on its contact shadow. Body, eyes and
 *    shadow are separate layers, so the shadow stays on the floor and the eyes
 *    can squeeze shut. With `inspecting` (someone is typing below it) a
 *    Sherlock deerstalker pops onto its head as it bends down toward the
 *    composer and raises a magnifying glass to one eye — which
 *    shows enlarged through the lens — and sways a little as it reads; when the
 *    typing stops it straightens back up.
 *
 * Motion is played from sprite strips (one rendered frame per cell), 24–30fps.
 * With `interactive` the full mascot is a button:
 *  - click: the hello wave; the next click a twirl, a full spin with a hop; and so on;
 *  - press and drag: it pops up into its picked-up pose (arms up, eyes wide)
 *    and hangs from the grip, swinging against the motion;
 *  - let go: it falls under gravity and lands feet first — a big squash, eyes
 *    squeezed shut, one bounce — sits there a moment, a little dazed, then
 *    pops back up, turns toward its spot, walks there a step at a time and
 *    turns back to face the reader.
 * Reduced motion keeps it still: no wave, no swing, no fall — it simply goes back.
 */

/* Measured off the renders by make_ui_assets2.py (fractions of the frame). */
const ASPECT = 764 / 720;
const WAVE_FRAMES = 48;
const WAVE_MS = Math.round((WAVE_FRAMES / 24) * 1000);
const FEET = { left: 0.3051, right: 0.7248, bottom: 0.9182 };
const EYES = { x: 0.5157, y: 0.3512 };

const SRC_ATLAS = {
  body: "/mascot/atlas/front.webp",
  eyes: "/mascot/atlas/eyes.webp",
  lift: "/mascot/atlas/lift.webp",
  stepL: "/mascot/atlas/step-l.webp",
  stepR: "/mascot/atlas/step-r.webp",
  shadow: "/mascot/atlas/shadow.webp",
  wave: "/mascot/atlas/wave.webp",
  face: "/mascot/atlas/face.webp",
  dir: "/mascot/atlas",
  eyesAt: EYES,
  lively: false,
  back: false,
  balance: false,
};
/* The rebuilt Atlas (see atlasAssets.ts), rendered from its rig: the same poses and strips. Its eyes are their own
   layer (cut from the still, the fur behind them filled): they squeeze shut on a fall, and blink now and then. */
const SRC_ATLAS_V2 = {
  body: "/mascot/atlas-v2/front.webp",
  eyes: "/mascot/atlas-v2/eyes.webp",
  lift: "/mascot/atlas-v2/lift.webp",
  stepL: "/mascot/atlas-v2/step-l.webp",
  stepR: "/mascot/atlas-v2/step-r.webp",
  shadow: "/mascot/atlas-v2/shadow.webp",
  wave: "/mascot/atlas-v2/wave.webp",
  face: "/mascot/atlas-v2/face.webp",
  dir: "/mascot/atlas-v2",
  /* The middle of his eye layer, where a blink squeezes to: his smooth domes (28 Nov, design/mascot/atlas_smooth_eyes.py). */
  eyesAt: { x: 0.5132, y: 0.3858 },
  lively: true,
  back: true,
  balance: true,
};
/* Mercer, the buying agent (see atlasAssets.ts): the blue plush with the brown cowboy hat, rebuilt from his new sheet
   (30 Nov) the way Iris is, his moves cut from video in the same frame as Atlas's (shaw-npd-npi
   design/mascot/mercer_video_portal.py), with every pose and strip he had: he squints happily as he waves, squeezes his
   eyes shut (> <) as he fights for his balance, and raises binoculars (the bend strip) where Atlas reads through his
   glass. This body has no watch, so he is the same in every project. His eyes are their own layer, so he blinks too. */
const SRC_MERCER = {
  body: "/mascot/mercer-v3/front.webp",
  eyes: "/mascot/mercer-v3/eyes.webp",
  lift: "/mascot/mercer-v3/lift.webp",
  stepL: "/mascot/mercer-v3/step-l.webp",
  stepR: "/mascot/mercer-v3/step-r.webp",
  shadow: "/mascot/mercer-v3/shadow.webp",
  wave: "/mascot/mercer-v3/wave.webp",
  face: "/mascot/mercer-v3/face.webp",
  dir: "/mascot/mercer-v3",
  eyesAt: { x: 0.5139, y: 0.5022 },
  lively: true,
  back: true,
  balance: true,
  /* drawn at 0.82 of his frame, so his widest move (the balance) fits at full size and no move changes his size; enlarged
     back about his feet here (Ashish, 30 Nov: "the video size is reducing when the animation appears") */
  scale: 1 / 0.82,
};

/* Iris, the planning agent (see atlasAssets.ts): the pink plush bunny. Her moves are
   cut from video in the same frame as Atlas's and Mercer's, with every pose and strip they have: she squints happily as
   she waves and squeezes her eyes shut (> <) as she fights for her balance. Her typing move brings a phone up in both
   paws (the bend strip) and then taps away on it (the typing strip, looped) while someone types. She plays them on
   Atlas's timing (wave 2 s, twirl 1 s with his hop: Ashish, 29 Nov, "why can't we do animation like this"). Her eyes are their own layer. */
const SRC_IRIS = {
  body: "/mascot/iris/front.webp",
  eyes: "/mascot/iris/eyes.webp",
  lift: "/mascot/iris/lift.webp",
  stepL: "/mascot/iris/step-l.webp",
  stepR: "/mascot/iris/step-r.webp",
  shadow: "/mascot/iris/shadow.webp",
  wave: "/mascot/iris/wave.avif",
  face: "/mascot/iris/face.webp",
  dir: "/mascot/iris",
  /* Her moves are drawn at twice the cell size (510x480 a frame), as AVIF: shown at her size on a retina screen the
     255x240 frames were enlarged and read as pixelated at her edges (Ashish, 30 Nov: "its looking pixelated when other
     animation is running"; "I can see the pixelation in the corners"); a WebP can't be that wide. */
  stripExt: "avif",
  eyesAt: { x: 0.5151, y: 0.4696 },
  lively: true,
  back: true,
  balance: true,
  typing: true,
  stepSpan: 31 / 255, // how far her feet spread in a step, as a share of her frame's width
  scale: 1.25, // tall and slim, she read small beside Atlas and Mercer (Ashish, 29 Nov: "the size is too small")
};

/* Christy, the customer-service agent (see atlasAssets.ts): the cream plush lamb (Ashish, 30 Nov: "lets use this as
   christy"). Built as Mercer's are (shaw-npd-npi `design/mascot/christy_video_portal.py`): her moves from video, at
   twice the cell size as AVIF (as Iris's), drawn at 0.82 of her frame so her widest move fits, and her signature move
   (the bend strip) puts on a call-centre headset. */
const SRC_CHRISTY = {
  body: "/mascot/christy/front.webp",
  eyes: "/mascot/christy/eyes.webp",
  lift: "/mascot/christy/lift.webp",
  stepL: "/mascot/christy/step-l.webp",
  stepR: "/mascot/christy/step-r.webp",
  shadow: "/mascot/christy/shadow.webp",
  wave: "/mascot/christy/wave.avif",
  face: "/mascot/christy/face.webp",
  dir: "/mascot/christy",
  stripExt: "avif",
  eyesAt: { x: 0.5122, y: 0.4753 },
  lively: true,
  back: true,
  balance: true,
  scale: 1 / 0.82,
};

/* Smooth sequences, each a horizontal sprite strip of rendered frames. */
const STRIPS = {
  bend: 12, // bending down with the glass, to fully bent
  "turn-l": 10, // turning to face screen-left, to the walking heading
  "turn-r": 10,
  "walk-l": 12, // one full walk cycle: left step, right step
  "walk-r": 12,
  "turn-b": 10, // turning round to show the back, to walk away up the page (mascots with `back`)
  "walk-b": 12, // one walk cycle seen from behind
  // Caught off balance as what he stands on is pulled away, and catching himself (mascots with `balance`): tips over
  // with his arms wide, hangs, comes back past upright, settles; eyes squeezed with effort, then a squint of relief.
  // -r tips to screen-right first (pulled to the left), -l to screen-left.
  "balance-r": 40,
  "balance-l": 40,
  twirl: 28, // a full spin; the last frame is the rest pose
  typing: 60, // (mascots with `typing`) tapping on the phone the bend brought up, looped while someone types
} as const;
const TYPING_MS = 5000; // the typing loop's length (five seconds of video)
type Strip = keyof typeof STRIPS;
const stripSrc = (n: Strip, dir = SRC_ATLAS.dir, ext = "webp") => `${dir}/${n}.${ext}`;
const TWIRL_MS = 1000;
const TWIRL_ON_CLICK = false;
const BALANCE_MS = Math.round((40 * 1000) / 24); // 40 frames at 24 fps, slow enough to read as a sway, not a shake

/* A balancing strip is 10,200 px wide. As a CSS background, Chrome decoded it only once the move had begun, and he
   vanished for a moment as it began (only his shadow showed), even with the image decoded beforehand. So it is
   decoded up front, the image kept, decoded again (at once, if it still is) before each move starts, and drawn as an
   <img decoding="sync">, which is painted with its first frame or not at all. */
export { AgentMascot as GlobeMascot };
const decodedStrips = new Map<string, HTMLImageElement>();
function decodeStrip(src: string): Promise<void> {
  let im = decodedStrips.get(src);
  if (!im) {
    im = new Image();
    im.src = src;
    decodedStrips.set(src, im);
  }
  return im.decode().catch(() => undefined);
}

const KEYFRAMES = [
  /* A strip played once: --gm-w is a frame's width, --gm-n how many frames. */
  "@keyframes globe-mascot-play{from{background-position-x:0}to{background-position-x:calc(var(--gm-w)*var(--gm-n)*-1)}}",
  /* The same, for a strip drawn as an <img> and slid along under a window one frame wide. */
  "@keyframes globe-mascot-slide{from{transform:translateX(0)}to{transform:translateX(calc(var(--gm-w)*var(--gm-n)*-1))}}",
  /* The hop the twirl spins in: crouch, up, down, a small landing squash. */
  "@keyframes globe-mascot-hop{0%{transform:none}12%{transform:scale(1.06,.92)}45%{transform:translateY(-13%) scale(.97,1.04)}78%{transform:none}88%{transform:scale(1.06,.93)}100%{transform:none}}",
  /* Picked up: a quick stretch, as if plucked off the floor. */
  "@keyframes globe-mascot-pop{0%{transform:scale(1,1)}35%{transform:scale(.9,1.12)}70%{transform:scale(1.04,.97)}100%{transform:scale(1,1)}}",
  /* Reading through the glass: a slow sway from side to side. */
  "@keyframes globe-mascot-scan{from{transform:rotate(-1.5deg)}to{transform:rotate(1.5deg)}}",
  /* A small landing: taking the glass out, putting it away. */
  "@keyframes globe-mascot-land{0%{transform:scale(1.08,.9)}50%{transform:scale(.98,1.03)}100%{transform:scale(1,1)}}",
].join("");

const DRAG_THRESHOLD = 4;
const STEP_MS = 1000 / 60;

/** Which agents have a mascot, by name ("Atlas", "atlas"): the rest keep their marble. Atlas everywhere; Mercer only
 *  for the companies trying him (atlasAssets.ts). Read at render time: the company comes from the session cookie. */
export type Mascot = "atlas" | "mercer" | "iris" | "christy";
export function mascotFor(agent: string | null | undefined): Mascot | null {
  const k = agent?.trim().toLowerCase();
  if (k === "atlas") return "atlas";
  if (k === "mercer" && usesMercerMascot()) return "mercer";
  if (k === "iris" && usesIrisMascot()) return "iris";
  if (k === "christy" && usesChristyMascot()) return "christy";
  return null;
}

function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

type Phase = "idle" | "held" | "fall" | "sit" | "stand" | "walk";
type Side = "l" | "r";
/* The walk's heading on screen: side-on to the left or right, or "b", away from the reader (up the page), back on. */
type Heading = Side | "b";
/* "strip": a frame of a sequence strip is showing (see `frame`). */
type Pose = "rest" | "lift" | "ouch" | "stepL" | "stepR" | "strip";
type Frame = { strip: Strip; i: number };
type Sim = {
  phase: Phase;
  x: number; y: number; vx: number; vy: number; a: number; va: number;
  tx: number; ty: number;
  /** transform origin, in px within the frame */
  ox: number; oy: number;
  floor: number;
  /** vertical scale (squash below 1, stretch above), with its spring velocity */
  sy: number; vsy: number;
  bounces: number;
  t: number;
  /** the walk home: which foot steps next, and how far into the current step */
  walk: { foot: 0 | 1; t: number; len: number; dir: Heading | null; stage: "turn" | "walk" | "back"; k: number } | null;
};

export function AgentMascot({
  size = 24,
  variant = "face",
  interactive: interactiveProp = false,
  inspecting: inspectingProp = false,
  alt = "",
  className,
  onSettle,
  drawScale = 1,
  walkHomeIf,
  onActivate,
  mascot = "atlas",
  stayInside,
  balance = 0,
  balanceTo = "right",
  assetBase: assetBaseProp,
  wearsWatch: wearsWatchProp,
}: {
  /** DS port: where the mascot sprite folders are served (each mascot's folder, e.g. `atlas-v2`, `mercer-v3`, sits under it). Default "/mascot". */
  assetBase?: string;
  /** DS port: Atlas with his watch (the portal shows it only for Fossil). Default false. */
  wearsWatch?: boolean;
  /** Bumped by the owner when what he stands on moves under him (the chat panel being dragged): he plays his
   *  balancing move, if he has one (Ashish, 28 Nov: "give the real animatoin for it with expression"). */
  balance?: number;
  /** Which way he tips first: away from the way he was pulled ("right" when what he stands on moved left). */
  balanceTo?: "left" | "right";
  /** Whose mascot: Atlas (the default) or Mercer. */
  mascot?: Mascot;
  /** A selector for an ancestor it can't be dragged out of (the chat panel): held, dropped or drifting, it stays inside. */
  stayInside?: string;
  /** Height in px. The face is square; the full mascot is a little wider than tall. */
  size?: number;
  variant?: "face" | "full";
  /** Full mascot only: click to wave, drag to pick it up and drop it. */
  interactive?: boolean;
  /** Full mascot only: holds up a magnifying glass to read what is being typed below. */
  inspecting?: boolean;
  /** Empty (the default) when a name beside it already says who this is. */
  alt?: string;
  className?: string;
  /** Set, it stays where it is dropped instead of walking home: called once it has landed, with how far it is
   *  from home (px), so the owner can move home there. It is then drawn at home again. */
  onSettle?: (dx: number, dy: number) => void;
  /** The scale the box around it is drawn at (FloatingAtlas): its moves are divided by it, so it stays under the pointer. */
  drawScale?: number;
  /** Asked when it comes to rest away from home: true walks it back home instead of settling where it landed. */
  walkHomeIf?: (dx: number, dy: number) => boolean;
  /** Called on a click (after it starts its wave or twirl). */
  onActivate?: () => void;
}) {
  const assets = useContext(AgentMascotAssets);
  const assetBase = assetBaseProp ?? assets.assetBase;
  const wearsWatch = wearsWatchProp ?? assets.wearsWatch;
  /* Without the watch outside Fossil: the same pictures from the folder rendered without it (mascotsWearWatch) */
  const noWatch = (src: typeof SRC_ATLAS): typeof SRC_ATLAS => {
    if (wearsWatch || src !== SRC_ATLAS_V2) return src;
    const to = `${src.dir}-nowatch`;
    const swap = (u: string) => u.replace(src.dir, to);
    return { ...src, body: swap(src.body), eyes: swap(src.eyes), lift: swap(src.lift), stepL: swap(src.stepL), stepR: swap(src.stepR),
      shadow: swap(src.shadow), wave: swap(src.wave), face: swap(src.face), dir: to };
  };
  const SRC: typeof SRC_ATLAS & { typing?: boolean; waveMs?: number; twirlMs?: number; scale?: number; twirlFrames?: number; stepSpan?: number; noHop?: boolean; stripExt?: string } =
    rebase(mascot === "mercer" ? SRC_MERCER : mascot === "iris" ? SRC_IRIS : mascot === "christy" ? SRC_CHRISTY : usesAtlasV2() ? noWatch(SRC_ATLAS_V2) : SRC_ATLAS, assetBase);
  const waveMs = SRC.waveMs ?? WAVE_MS;
  const twirlMs = SRC.twirlMs ?? TWIRL_MS;
  const twirlN = SRC.twirlFrames ?? STRIPS.twirl;
  const strip = (n: Strip) => stripSrc(n, SRC.dir, SRC.stripExt);
  const interactive = interactiveProp;
  const inspecting = inspectingProp;
  const [play, setPlay] = useState(0);
  const [pose, setPoseState] = useState<Pose>("rest");
  const poseRef = useRef<Pose>("rest");
  const setPose = (p: Pose) => {
    poseRef.current = p;
    setPoseState(p);
  };
  const [busy, setBusy] = useState(false); // a pick-up-and-drop is playing out
  const [spin, setSpin] = useState(0); // twirls started
  const [frame, setFrameState] = useState<Frame | null>(null); // the sim's current strip frame
  const frameRef = useRef<Frame | null>(null);
  const setFrame = (f: Frame | null) => {
    const cur = frameRef.current;
    if (cur === f || (cur && f && cur.strip === f.strip && cur.i === f.i)) return;
    frameRef.current = f;
    setFrameState(f);
  };
  const clicks = useRef(0);
  const waving = play > 0;
  const spinning = spin > 0;
  const [bal, setBal] = useState(0); // balancing moves started
  const [balTo, setBalTo] = useState<"left" | "right">("right"); // fixed when one starts
  const balancing = bal > 0;
  const balStrip: Strip = balTo === "left" ? "balance-l" : "balance-r";
  const acting = waving || spinning || balancing;

  const mover = useRef<HTMLSpanElement>(null);
  const squash = useRef<HTMLSpanElement>(null);
  const shadowEl = useRef<HTMLImageElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const sim = useRef<Sim | null>(null);
  const lim = useRef<{ x0: number; x1: number; y0: number; y1: number } | null>(null);
  const raf = useRef(0);
  const last = useRef(0);

  const reading = variant === "full" && inspecting && !acting && !busy;

  // Fetch the poses up front so none of them waits on a click or a keystroke.
  useEffect(() => {
    if (variant !== "full") return;
    const strips = (Object.keys(STRIPS) as Strip[]).filter((n) => (SRC.back || !n.endsWith("-b")) && !n.startsWith("balance") && (SRC.typing || n !== "typing")).map(strip);
    // decoded and kept, so each move's first frame is ready the moment it starts (no blank frame)
    for (const src of interactive ? [SRC.wave, SRC.lift, SRC.stepL, SRC.stepR, ...strips] : [strip("bend")]) void decodeStrip(src);
    if (interactive && SRC.balance) for (const n of ["balance-r", "balance-l"] as const) void decodeStrip(strip(n));
  }, [interactive, variant, SRC]);

  // The wave and the twirl end on the rest pose; hand back to the still layers after.
  useEffect(() => {
    if (!waving) return;
    const t = setTimeout(() => setPlay(0), waveMs + 40);
    return () => clearTimeout(t);
  }, [waving, play]);
  /* Asked to balance: plays once through, unless he is already balancing (it is never cut short and restarted: that
     snapped him back upright mid-sway) or motion is reduced. */
  useEffect(() => {
    if (!balance || !SRC.balance || reducedMotion() || bal > 0) return;
    const to = balanceTo;
    let live = true;
    void decodeStrip(strip(to === "left" ? "balance-l" : "balance-r")).then(() => {
      if (!live) return;
      setBalTo(to);
      setBal((n) => (n > 0 ? n : n + 1));
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [balance]);
  useEffect(() => {
    if (!balancing) return;
    const t = setTimeout(() => setBal(0), BALANCE_MS + 40);
    return () => clearTimeout(t);
  }, [balancing, bal]);
  /* The strip goes over the still for its first two frames (its frame 1 is the still pose), so a strip painted a frame
     late never leaves him blank; then the still goes. */
  const [balCovered, setBalCovered] = useState(false);
  useEffect(() => {
    if (!balancing) {
      setBalCovered(false);
      return;
    }
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setBalCovered(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [balancing, bal]);
  const hideStill = acting && !(balancing && !balCovered && !waving && !spinning);
  useEffect(() => {
    if (!spinning) return;
    const t = setTimeout(() => setSpin(0), twirlMs + 40);
    return () => clearTimeout(t);
  }, [spinning, spin]);

  /* Bending down to read (and straightening up after): a frame every 30ms,
     toward fully bent while someone types, back to standing when they stop. */
  const [bend, setBend] = useState(0);
  useEffect(() => {
    const goal = reading ? STRIPS.bend : 0;
    if (bend === goal) return;
    if (reducedMotion()) {
      setBend(goal);
      return;
    }
    const t = setTimeout(() => setBend((b) => b + Math.sign(goal - b)), 30);
    return () => clearTimeout(t);
  }, [reading, bend]);

  /* Typing on her phone (mascots with `typing`): once the bend has brought the phone all the way up, the typing strip
     loops for as long as someone types. */
  const [tap, setTap] = useState(0);
  const tapping = !!SRC.typing && reading && bend === STRIPS.bend && !reducedMotion();
  useEffect(() => {
    if (!tapping) {
      setTap(0);
      return;
    }
    const t = setInterval(() => setTap((i) => (i + 1) % STRIPS.typing), TYPING_MS / STRIPS.typing);
    return () => clearInterval(t);
  }, [tapping]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* Lively eyes (the rebuilt Atlas): a quick blink every few seconds, now and then a double one. */
  const [blink, setBlink] = useState(false);
  const lively = SRC.lively && variant === "full" && !reducedMotion();
  useEffect(() => {
    if (!lively) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        const twice = Math.random() < 0.25;
        setBlink(true);
        t = setTimeout(() => {
          setBlink(false);
          if (twice) t = setTimeout(() => { setBlink(true); t = setTimeout(() => { setBlink(false); next(); }, 110); }, 140);
          else next();
        }, 120);
      }, 2600 + Math.random() * 3200);
    };
    next();
    return () => clearTimeout(t);
  }, [lively]);

  if (variant === "face") {
    const a11y = alt === "" ? ({ "aria-hidden": true } as const) : ({ role: "img", "aria-label": alt } as const);
    return (
      <span className={className} {...a11y} style={{ display: "inline-flex", width: size, height: size, flexShrink: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a pre-sized transparent WebP */}
        <img src={SRC.face} alt="" width={size} height={size} draggable={false} style={{ width: size, height: size }} />
      </span>
    );
  }

  const width = Math.round(size * ASPECT);
  const layer: CSSProperties = { position: "absolute", inset: 0, width, height: size, userSelect: "none", pointerEvents: "none" };
  const still = reducedMotion();
  /* Any pose that replaces the resting body and eyes. */
  const stepping = pose === "stepL" || pose === "stepR" || pose === "strip";
  /* What strip frame to show, if any: the sim's, else the bend. */
  const shown: Frame | null =
    pose === "strip" && frame
      ? frame
      : tapping && !acting
        ? { strip: "typing", i: tap }
        : bend > 0 && !acting
          ? { strip: "bend", i: bend - 1 }
          : null;

  /* Points the motion pivots on, in px within the frame. */
  const GRIP = { x: width * 0.5, y: size * 0.12 }; // held from the top of the head
  const BASE = { x: width * EYES.x, y: size * FEET.bottom }; // standing on its feet

  const fresh = (): Sim => ({
    phase: "idle", x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, tx: 0, ty: 0,
    ox: BASE.x, oy: BASE.y, floor: 0, sy: 1, vsy: 0, bounces: 0, t: 0, walk: null,
  });

  /* Move the pivot without the picture jumping: compensate the translation
     for the rotation already applied. t' = t + (I − R)(o − o'). */
  const setOrigin = (s: Sim, o: { x: number; y: number }) => {
    const r = (s.a * Math.PI) / 180;
    const c = Math.cos(r);
    const sn = Math.sin(r);
    const dx = s.ox - o.x;
    const dy = s.oy - o.y;
    s.x += dx - (c * dx - sn * dy);
    s.y += dy - (sn * dx + c * dy);
    s.ox = o.x;
    s.oy = o.y;
  };

  const bump = (name: "pop" | "land", ms: number, origin: string) => {
    const el = squash.current;
    if (!el || still) return;
    el.style.animation = "none";
    void el.offsetWidth; // restart the animation
    el.style.transformOrigin = origin;
    el.style.animation = `globe-mascot-${name} ${ms}ms cubic-bezier(.3,.7,.4,1) 1`;
  };

  /* Her drawing is enlarged (SRC.scale) about her feet, and so would be every move of it: the moves are divided by it,
     so she stays under the pointer (Ashish, 29 Nov: "make sure the mascot does not go far from the cursor"). */
  /* Read on every frame from a ref: the frame loop keeps the paint function it started with, and the box's scale
     changes as he is picked up (a stale scale made him run ahead of the pointer). */
  const kRef = useRef(1);
  kRef.current = (SRC.scale && variant === "full" ? SRC.scale : 1) * drawScale;
  const paint = (s: Sim) => {
    const m = mover.current;
    if (m) {
      m.style.transformOrigin = `${s.ox.toFixed(1)}px ${s.oy.toFixed(1)}px`;
      /* Squash keeps the volume: flatter is wider. */
      const sx = 1 + (1 - s.sy) * 0.85;
      m.style.transform = `translate(${(s.x / kRef.current).toFixed(2)}px, ${(s.y / kRef.current).toFixed(2)}px) rotate(${s.a.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${s.sy.toFixed(3)})`;
    }
    const sh = shadowEl.current;
    if (sh) {
      /* On the floor under the mascot: smaller and fainter the higher it is. */
      const lifted = s.phase === "held" || s.phase === "fall" ? Math.max(0, s.floor - s.y) : 0;
      const k = Math.min(1, lifted / (size * 1.6));
      const spread = Math.max(0, 1 - s.sy) * 0.9; // a squashed body sits wider on the floor
      sh.style.transform = `translate(${(s.x / kRef.current).toFixed(2)}px, ${(s.floor / kRef.current).toFixed(2)}px) scale(${(1 - 0.45 * k + spread).toFixed(3)}, ${(1 - 0.45 * k).toFixed(3)})`;
      sh.style.opacity = (1 - 0.65 * k).toFixed(3);
    }
  };

  const finish = (s: Sim) => {
    Object.assign(s, fresh());
    paint(s);
    raf.current = 0;
    setBusy(false);
    setFrame(null);
    setPose("rest");
  };

  /* Kept inside `stayInside` (Ashish, 27 Nov: "don't allow dragging outside of the chat"): how far it may be from home
     each way, in px, measured when it is picked up. */
  const keepIn = (s: Sim, stop = false) => {
    const L = lim.current;
    if (!L) return;
    const x = Math.max(L.x0, Math.min(L.x1, s.x));
    if (x !== s.x) {
      s.x = x;
      if (stop) s.vx = 0;
    }
    s.y = Math.max(L.y0, Math.min(L.y1, s.y));
  };

  /* One 60Hz step of whichever phase the drop is in. */
  const advance = (s: Sim) => {
    const g = size * 0.009; // about 1 g at this scale: the mascot is a toy a hand high
    /* The squash spring runs in every phase: impacts kick it, it rings out. */
    const squashTo = (target: number, k = 0.22, damp = 0.72) => {
      s.vsy = (s.vsy + (target - s.sy) * k) * damp;
      s.sy = Math.max(0.62, Math.min(1.16, s.sy + s.vsy));
    };
    switch (s.phase) {
      case "held": {
        s.vx = (s.vx + (s.tx - s.x) * 0.2) * 0.62;
        s.vy = (s.vy + (s.ty - s.y) * 0.2) * 0.62;
        s.x += s.vx;
        s.y += s.vy;
        keepIn(s);
        s.floor = landing(s.y); // the shadow stays right under it, however far behind the pointer its swing is
        /* Hanging from the grip, the body trails the motion. */
        const swing = Math.max(-20, Math.min(20, s.vx * 1.6));
        s.va = (s.va + (swing - s.a) * 0.18) * 0.76;
        s.a += s.va;
        squashTo(1);
        return;
      }
      case "fall": {
        s.vy += g;
        s.vx *= 0.985;
        s.x += s.vx;
        s.y += s.vy;
        keepIn(s, true);
        /* Rights itself in the air, feet first, and stretches a little with the speed. */
        s.va = (s.va + (0 - s.a) * 0.1) * 0.8;
        s.a += s.va;
        squashTo(1 + Math.min(0.08, Math.max(0, s.vy) * 0.012), 0.3, 0.6);
        if (s.y >= s.floor) {
          s.y = s.floor;
          const impact = s.vy;
          s.vx *= 0.4;
          if (impact > g * 7 && s.bounces < 1) {
            /* Feet first into the floor: a big squash, eyes shut, one bounce. */
            s.vsy = -Math.min(0.34, impact * 0.045);
            s.vy = -impact * 0.3;
            s.bounces++;
            setPose("ouch");
          } else {
            /* The second, softer landing: it plops down and stays down for a moment. */
            s.vsy = -Math.min(0.2, impact * 0.03 + 0.06);
            s.vy = 0;
            s.phase = "sit";
            s.t = 0;
            if (s.bounces === 0 && impact < g * 7) setPose("rest"); // barely dropped: no fuss
          }
        }
        return;
      }
      case "sit": {
        /* Sat down hard: squashed, a dizzy little wobble, eyes still shut. */
        s.t++;
        const dazed = s.bounces > 0;
        squashTo(dazed ? 0.86 : 0.95, 0.2, 0.7);
        s.a = dazed ? 4.5 * Math.sin(s.t / 3.2) * Math.exp(-s.t / 22) : 0;
        s.x += s.vx;
        s.vx *= 0.8;
        keepIn(s, true);
        if (s.t > (dazed ? 46 : 12)) {
          /* Pops back up with a stretch and opens its eyes. */
          s.phase = "stand";
          s.t = 0;
          s.vsy = dazed ? 0.09 : 0.04;
          setPose("rest");
        }
        return;
      }
      case "stand": {
        s.t++;
        squashTo(1, 0.24, 0.7);
        s.a *= 0.8;
        if (s.t > 18 && Math.abs(s.sy - 1) < 0.006 && Math.abs(s.vsy) < 0.004) {
          s.sy = 1;
          s.vsy = 0;
          s.a = 0;
          if (onSettle && Math.hypot(s.x, s.y) > 1.5 && !walkHomeIf?.(s.x, s.y)) {
            /* Stays where it landed: home moves there, and it is drawn at home. */
            onSettle(s.x, s.y);
            finish(s);
            return;
          }
          s.phase = Math.hypot(s.x, s.y) > 1.5 ? "walk" : "idle";
          s.t = 0;
          s.walk = null;
        }
        return;
      }
      case "walk": {
        /* Turns toward home, walks there a step at a time, and turns back to face
           the reader. A walk too short to be worth turning for is a front-on shuffle. */
        const STEP = 16; // frames per step, about four steps a second
        const TURN = 2; // sim frames per turn frame: a turn takes about a third of a second
        /* A mascot whose step pictures set its stride (Iris: her feet spread 31 of 255 px in a side step) travels exactly
           that far each step, at the size it is drawn, so her feet don't slide (Ashish, 29 Nov: "it feels like the mascot
           is walking but not moving in that same speed"). */
        const stride = SRC.stepSpan ? width * SRC.stepSpan * kRef.current : size * 0.11;
        squashTo(1);
        if (!s.walk) {
          s.t++;
          if (s.t < 10) return; // a beat to get its bearings
          s.floor = s.y; // where it got up
          /* Below home and mostly straight up from it, it walks away from the reader, so it shows its back (Ashish,
             27 Nov: "when mascot is send below and is walking up … we have to show the back of mascot"). */
          const away = SRC.back && s.floor > size * 0.15 && s.floor > Math.abs(s.x) * 0.9;
          const dir: Heading | null = away ? "b" : Math.abs(s.x) > size * 0.15 ? (s.x > 0 ? "l" : "r") : null; // right of home walks left
          s.walk = { foot: s.x > 0 ? 1 : 0, t: 0, len: 0, dir, stage: dir ? "turn" : "walk", k: 0 };
        }
        const w = s.walk;
        if (w.stage === "turn" || w.stage === "back") {
          /* Through the turn, frame by frame: out to the walking heading, or back to the front. */
          const n = STRIPS[`turn-${w.dir!}`];
          w.k++;
          const i = Math.min(n - 1, Math.floor(w.k / TURN));
          setFrame({ strip: `turn-${w.dir!}`, i: w.stage === "turn" ? i : n - 1 - i });
          if (poseRef.current !== "strip") setPose("strip");
          s.a = 0;
          s.y = s.floor;
          if (w.k >= TURN * n) {
            if (w.stage === "turn") {
              w.stage = "walk";
              w.k = 0;
            } else {
              s.walk = null;
              s.phase = "stand";
              s.t = 10;
              s.vsy = -0.03; // settles as it faces front again
              setFrame(null);
              setPose("rest");
            }
          }
          return;
        }
        /* It walks along the floor; the bob below only lifts the drawing. */
        const dist = Math.hypot(s.x, s.floor);
        /* Full strides, then one last step for whatever is left. */
        if (w.t === 0) w.len = Math.min(dist, stride);
        /* A walk on step pictures (SRC.stepSpan) travels only while the feet change, half the stride as each step
           begins and half as it ends, and stands still while a step is held, so the planted foot doesn't slide */
        /* eased, not stop-start: fastest as the feet change, slowest (never stopped) while a step is held (Ashish,
           29 Nov: "it is perfect now but the smoothness is missing") */
        const uNow = (w.t + 0.5) / STEP;
        const ease = 0.35 + 0.65 * (Math.cos(2 * Math.PI * uNow) + 1) / 2;
        const speed = SRC.stepSpan ? Math.min(dist, (w.len / STEP) * (ease / 0.675)) : Math.min(dist, w.len / STEP);
        if (dist > 0.01) {
          s.x -= (s.x / dist) * speed;
          s.floor -= (s.floor / dist) * speed;
        }
        w.t++;
        const u = w.t / STEP;
        const lifting = u < 0.62;
        if (w.dir) {
          /* Side-on: the walk cycle, frame by frame — each step is half the cycle, left first. */
          const n = STRIPS[`walk-${w.dir}`];
          const cycle = (w.foot === 0 ? 0 : 0.5) + Math.min(1, u) / 2;
          setFrame({ strip: `walk-${w.dir}`, i: Math.floor(cycle * n) % n });
          if (poseRef.current !== "strip") setPose("strip");
          /* Side-on, a little pitch into each step; from behind, a small rock onto the planted foot. */
          s.a =
            w.dir === "b"
              ? (w.foot === 0 ? -1 : 1) * 2.4 * Math.sin(Math.PI * Math.min(1, u))
              : (w.dir === "l" ? -1 : 1) * 1.6 * Math.sin(Math.PI * Math.min(1, u));
        } else {
          const pose: Pose = lifting ? (w.foot === 0 ? "stepL" : "stepR") : "rest";
          if (pose !== poseRef.current) setPose(pose);
          /* Front-on: rocks onto the planted foot; left foot up leans the body right. */
          s.a = (w.foot === 0 ? 1 : -1) * 4.5 * Math.sin(Math.PI * Math.min(1, u / 0.85));
        }
        s.y = s.floor - size * 0.018 * Math.sin(Math.PI * u);
        if (w.t === Math.round(STEP * 0.62)) s.vsy = w.dir ? -0.02 : -0.035; // the foot comes down
        if (w.t >= STEP) {
          w.t = 0;
          w.foot = w.foot === 0 ? 1 : 0;
          if (Math.hypot(s.x, s.floor) < 0.5) {
            s.x = 0;
            s.y = 0;
            s.floor = 0;
            s.a = 0;
            if (w.dir) {
              w.stage = "back";
              w.k = 0;
            } else {
              s.walk = null;
              s.phase = "stand";
              s.t = 10; // already upright: just let the last squash ring out
              setPose("rest");
            }
          }
        }
        return;
      }
      default:
        return;
    }
  };

  const tick = (now: number) => {
    const s = sim.current;
    if (!s) return;
    /* Held, he follows the pointer smoothly at any frame rate (Ashish, 27 Nov: "on drag the mascot is not smooth"):
       eased toward it by the time passed, about 45 ms behind, with no spring to overshoot or step to judder on a
       120 Hz display; the lean he hangs at eases the same way. The fall, the sit and the walk keep their physics. */
    if (s.phase === "held") {
      const dt = Math.min(64, Math.max(1, now - (last.current || now - STEP_MS)));
      last.current = now;
      const px = s.x, py = s.y;
      const f = 1 - Math.exp(-dt / 45);
      s.x += (s.tx - s.x) * f;
      s.y += (s.ty - s.y) * f;
      keepIn(s);
      s.vx = ((s.x - px) * STEP_MS) / dt; // per 60 Hz step, as the fall expects when he is let go
      s.vy = ((s.y - py) * STEP_MS) / dt;
      s.floor = landing(s.y);
      const lean = Math.max(-16, Math.min(16, s.vx * 1.4));
      s.a += (lean - s.a) * (1 - Math.exp(-dt / 90));
      s.va = 0;
      s.sy += (1 - s.sy) * (1 - Math.exp(-dt / 60));
      s.vsy = 0;
      paint(s);
      raf.current = requestAnimationFrame(tick);
      return;
    }
    /* Otherwise fixed 60Hz steps against the clock, so the feel is the same on any display;
       at most four per frame so a stalled tab does not leap. */
    const n = Math.min(4, Math.max(1, Math.round((now - (last.current || now - STEP_MS)) / STEP_MS)));
    last.current = now;
    for (let i = 0; i < n && s.phase !== "idle"; i++) advance(s);
    if (s.phase === "idle") {
      finish(s);
      return;
    }
    paint(s);
    raf.current = requestAnimationFrame(tick);
  };
  const run = () => {
    if (raf.current) return;
    last.current = 0;
    raf.current = requestAnimationFrame(tick);
  };

  const figure = (
    <span
      style={{
        position: "absolute",
        inset: 0,
        /* a mascot drawn small for its frame (Iris is tall and slim) is enlarged about her feet */
        transform: SRC.scale && variant === "full" ? `scale(${SRC.scale})` : undefined,
        transformOrigin: "51.5% 91.8%",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- a pre-sized transparent WebP */}
      <img ref={shadowEl} src={SRC.shadow} alt="" width={width} height={size} draggable={false} style={{ ...layer, transformOrigin: `${EYES.x * 100}% 91%` }} />
      <span ref={mover} style={{ position: "absolute", inset: 0, willChange: "transform" }}>
        <span ref={squash} style={{ position: "absolute", inset: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a pre-sized transparent WebP */}
          <img
            src={SRC.body}
            alt=""
            width={width}
            height={size}
            draggable={false}
            style={{ ...layer, opacity: hideStill || shown || pose === "lift" || stepping ? 0 : 1 }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- the eye layer: squeezes shut after a fall */}
          <img
            src={SRC.eyes}
            alt=""
            width={width}
            height={size}
            draggable={false}
            style={{
              ...layer,
              opacity: hideStill || shown || pose === "lift" || stepping ? 0 : 1,
              transform:
                pose === "ouch"
                  ? "scaleY(0.16)"
                  : lively && blink
                    ? "scaleY(0.12)"
                    : "none",
              transformOrigin: `${SRC.eyesAt.x * 100}% ${SRC.eyesAt.y * 100}%`,
              transition: still
                ? "none"
                : blink
                  ? "transform 60ms ease-in"
                  : lively && pose !== "ouch"
                    ? "transform 140ms ease-out"
                    : "transform 200ms cubic-bezier(0.34, 1.4, 0.64, 1)",
            }}
          />
          {/* A frame of a sequence strip: bending down to read, turning, walking. Fully bent, it sways as it reads. */}
          {/* Strips are drawn as <img decoding="sync"> slid one frame at a time, as the balance is: as a CSS background
              Chrome decoded a strip only once it was first painted, and the mascot vanished for a frame as each move
              began (Ashish, 29 Nov: "the blink effect is there it seems when I do any action"). */}
          {shown && (
            <span
              aria-hidden="true"
              style={{
                ...layer,
                overflow: "hidden",
                transformOrigin: "50% 91%",
                animation:
                  shown.strip === "bend" && bend === STRIPS.bend && !still && !SRC.typing
                    ? "globe-mascot-scan 1.6s ease-in-out infinite alternate"
                    : "none",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- a sprite strip, shown one frame at a time */}
              <img
                src={strip(shown.strip)}
                alt=""
                decoding="sync"
                draggable={false}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: width * STRIPS[shown.strip],
                  height: size,
                  maxWidth: "none",
                  transform: `translateX(${-shown.i * width}px)`,
                }}
              />
            </span>
          )}
          {interactive && (
            // eslint-disable-next-line @next/next/no-img-element -- the picked-up pose, shown while held and falling
            <img src={SRC.lift} alt="" width={width} height={size} draggable={false} style={{ ...layer, opacity: pose === "lift" ? 1 : 0 }} />
          )}
          {interactive &&
            (["stepL", "stepR"] as const).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element -- a walking pose, shown on the way home
              <img key={p} src={SRC[p]} alt="" width={width} height={size} draggable={false} style={{ ...layer, opacity: pose === p ? 1 : 0 }} />
            ))}
          {waving && (
            <span key={play} aria-hidden="true" style={{ ...layer, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a sprite strip, slid one frame at a time */}
              <img
                src={SRC.wave}
                alt=""
                decoding="sync"
                draggable={false}
                style={
                  {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: width * WAVE_FRAMES,
                    height: size,
                    maxWidth: "none",
                    "--gm-w": `${width}px`,
                    "--gm-n": WAVE_FRAMES,
                    animation: `globe-mascot-slide ${waveMs}ms steps(${WAVE_FRAMES}) 1`,
                  } as CSSProperties
                }
              />
            </span>
          )}
          {balancing && !spinning && !waving && (
            <span key={`bal-${bal}`} aria-hidden="true" style={{ ...layer, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a sprite strip, slid one frame at a time */}
              <img
                src={strip(balStrip)}
                alt=""
                decoding="sync"
                draggable={false}
                style={
                  {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: width * STRIPS[balStrip],
                    height: size,
                    maxWidth: "none",
                    "--gm-w": `${width}px`,
                    "--gm-n": STRIPS[balStrip],
                    animation: `globe-mascot-slide ${BALANCE_MS}ms steps(${STRIPS[balStrip]}) 1`,
                  } as CSSProperties
                }
              />
            </span>
          )}
          {spinning && (
            <span
              key={`spin-${spin}`}
              aria-hidden="true"
              /* Iris spins without the hop: its landing squash, just before she settles, read as a glitch (Ashish,
                 29 Nov: "at the end the stutter is there, not syncing with the end state of the mascot") */
              style={{ ...layer, overflow: "hidden", transformOrigin: "50% 91%", animation: SRC.noHop ? "none" : `globe-mascot-hop ${twirlMs}ms ease-in-out 1` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- a sprite strip, slid one frame at a time */}
              <img
                src={strip("twirl")}
                alt=""
                decoding="sync"
                draggable={false}
                style={
                  {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: width * twirlN,
                    height: size,
                    maxWidth: "none",
                    "--gm-w": `${width}px`,
                    "--gm-n": twirlN,
                    animation: `globe-mascot-slide ${twirlMs}ms steps(${twirlN}) 1`,
                  } as CSSProperties
                }
              />
            </span>
          )}
        </span>
      </span>
    </span>
  );

  const box: CSSProperties = { position: "relative", display: "inline-block", width, height: size, flexShrink: 0 };

  if (!interactive) {
    const a11y = alt === "" ? ({ "aria-hidden": true } as const) : ({ role: "img", "aria-label": alt } as const);
    return (
      <span className={className} {...a11y} style={box}>
        <style>{KEYFRAMES}</style>
        {figure}
      </span>
    );
  }

  /* Picked up, it rises a little off the floor as well as following the pointer. */
  const LIFT = size * 0.12;
  /* Where its feet land if it is let go with its drawing at `y`: it drops the little it was lifted. At home (not free to
     roam) it falls back to its own floor when held above it, and lands where it is when held below it, never past the
     bottom of the area it is kept in. */
  const landing = (y: number) => {
    if (onSettle) return y + LIFT;
    const L = lim.current;
    return Math.min(L ? L.y1 : Infinity, Math.max(0, y + LIFT));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || acting) return;
    /* Capture at once: a quick flick leaves the button before it counts as a drag. */
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      d.moved = true;
      /* Picked up mid-drop, it is caught where it is. */
      const s = sim.current && sim.current.phase !== "idle" ? sim.current : (sim.current = fresh());
      s.a = 0;
      s.va = 0;
      s.sy = 1;
      s.vsy = 0;
      setOrigin(s, GRIP);
      s.phase = "held";
      s.walk = null;
      setBusy(true);
      setPose("lift");
      bump("pop", 300, "50% 50%");
      /* Measure the drag from where it is now, so a catch mid-drop does not jump. */
      d.x -= s.x;
      d.y -= s.y;
      /* The button stays at home (only the drawing moves), so its box is home's. */
      const area = stayInside ? e.currentTarget.closest(stayInside) : null;
      if (area) {
        const a = area.getBoundingClientRect();
        const h = e.currentTarget.getBoundingClientRect();
        const pad = 8;
        lim.current = { x0: a.left + pad - h.left, x1: a.right - pad - h.right, y0: a.top + pad - h.top, y1: a.bottom - pad - h.bottom };
      } else lim.current = null;
    }
    const s = sim.current!;
    s.tx = e.clientX - d.x;
    s.ty = e.clientY - d.y - LIFT;
    const L = lim.current;
    if (L) {
      s.tx = Math.max(L.x0, Math.min(L.x1, s.tx));
      s.ty = Math.max(L.y0, Math.min(L.y1, s.ty));
    }
    /* The ground under it while it is held is where its feet would land if it were let go here: the shadow sits on it,
       so it follows the drag (Ashish, 27 Nov: "the shadow should move along when user is draggin it"). Free to roam,
       that is in every direction; at home, held above its floor, the shadow stays on the floor and fades with height. */
    s.floor = landing(s.ty);
    if (still) {
      Object.assign(s, { x: s.tx, y: s.ty, vx: 0, vy: 0, a: 0, va: 0 });
      paint(s);
    } else run();
  };
  const endDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) return;
    suppressClick.current = true; // a drag is not a click
    const s = sim.current!;
    if (onSettle) {
      /* Free to roam: it is let go right under the pointer, however far behind its swing was. */
      s.x = s.tx;
      s.y = s.ty;
      s.vx *= 0.3;
      s.vy = 0;
    }
    if (still) {
      if (onSettle) onSettle(s.x, s.y);
      finish(s);
      return;
    }
    /* Let go: it falls straight down from where it is, keeping its sideways drift.
       The floor is its own baseline, or lower if it was dropped below it. */
    setOrigin(s, { x: BASE.x, y: BASE.y });
    s.floor = landing(s.y); // it drops the little it was lifted, right there (or back onto its own floor)
    s.vy = Math.min(s.vy, 0) * 0.3;
    s.vx = Math.max(-size * 0.06, Math.min(size * 0.06, s.vx));
    s.bounces = 0;
    s.phase = "fall";
    run();
  };
  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (busy) return;
    onActivate?.(); // even mid-wave, and with reduced motion: the click still does its job
    if (still || acting) return;
    /* A click waves hello. The twirl (every other click) is off for now; its strips and code are kept (Ashish, 29 Nov:
       "keep these twirl effects, but remove it as an effect for now"). Set TWIRL_ON_CLICK to bring it back. */
    clicks.current += 1;
    if (!TWIRL_ON_CLICK || clicks.current % 2 === 1) setPlay((n) => n + 1);
    else setSpin((n) => n + 1);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      aria-label={alt || "Say hello"}
      className={className}
      style={{
        ...box,
        padding: 0,
        border: 0,
        background: "none",
        borderRadius: 12,
        cursor: pose === "lift" ? "grabbing" : "grab",
        touchAction: "none",
        zIndex: busy ? 10 : undefined,
      }}
    >
      <style>{KEYFRAMES}</style>
      {figure}
    </button>
  );
}
