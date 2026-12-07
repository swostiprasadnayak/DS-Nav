import type { Mascot } from "./AgentMascot";

/**
 * DS port of the supply-chain portal's agent roster (demo @ ff3f33c): src/types/persona.ts (role, what it does),
 * src/components/console/shared/AgentOrb.tsx (AGENT_TINT, AGENT_ICON) and atlasAssets.ts (which agents stand as a mascot,
 * who wears what). Asset paths are relative to where the app serves `brand/agents/*.png` (logos) and `mascot/*` (sprites).
 */
export type AgentKey = "atlas" | "mercer" | "iris" | "christy" | "tova" | "sawyer";

export interface AgentProfile {
  key: AgentKey;
  name: string;
  /** "Executive agent", "Buying agent"… */
  role: string;
  /** The seat it works (persona id in the portal). */
  seat: "executive" | "buyer" | "planner" | "csr" | "logistics" | "plant";
  /** One line on what it does. */
  does: string;
  /** Its own icon, under the logo base: `brand/agents/<key>.png`. */
  logo: string;
  /** Its mascot, when it stands as one (and roams the page with FloatingAtlas); null keeps the logo. */
  mascot: Mascot | null;
  /** What the mascot wears: Atlas's watch (Fossil only, via `wearsWatch`), Mercer's cowboy hat (always, in his sprites),
   *  Christy's headset (her bend move), Iris's phone (her typing move). */
  wears?: string;
  /** The marble palette (AGENT_TINT), for a bar, chip or rule in the agent's colour. Sawyer has none in the portal. */
  tint?: { ink: string; body: string; light: string };
}

export const AGENT_PROFILES: Record<AgentKey, AgentProfile> = {
  atlas: {
    key: "atlas", name: "Atlas", role: "Executive agent", seat: "executive", logo: "brand/agents/atlas.png", mascot: "atlas",
    wears: "Watch on Fossil (wearsWatch); none elsewhere",
    does: "Reads across all four towers, names where the month stands on cost, value, service and transport, and walks the exposure back to the seat that owns it.",
    tint: { ink: "#2a0e9e", body: "#7d5cff", light: "#d9d2ff" },
  },
  mercer: {
    key: "mercer", name: "Mercer", role: "Buying agent", seat: "buyer", logo: "brand/agents/mercer.png", mascot: "mercer",
    wears: "Brown cowboy hat; binoculars on his bend move",
    does: "Catches the vendor's lead-time change, informs the customer, and updates the vendor's lead time for the next three months so every order plans against it.",
    tint: { ink: "#0b2a7a", body: "#3d8bff", light: "#bfe3ff" },
  },
  iris: {
    key: "iris", name: "Iris", role: "Planning agent", seat: "planner", logo: "brand/agents/iris.png", mascot: "iris",
    wears: "Phone she types on while you type (Fossil keeps her logo and side chat)",
    does: "Sees the new lead time, raises safety stock to cover it, replans coverage across the network and raises the purchase requisitions — before anyone builds a spreadsheet.",
    tint: { ink: "#7a0b5f", body: "#ff5ec4", light: "#ffd9f0" },
  },
  christy: {
    key: "christy", name: "Christy", role: "Service agent", seat: "csr", logo: "brand/agents/christy.png", mascot: "christy",
    wears: "Call-centre headset on her bend move",
    does: "Tells the customer about the delay, offers an alternate product or the option to wait, and settles the claim if units arrive damaged.",
    tint: { ink: "#8f1533", body: "#ff6a4d", light: "#ffe0c2" },
  },
  tova: {
    key: "tova", name: "Tova", role: "Logistics coordinator", seat: "logistics", logo: "brand/agents/tova.png", mascot: null,
    does: "Chooses own-truck vs hired carrier on real cost, reconciles one trusted arrival time from the three systems, and warns the customer early if it slips.",
    tint: { ink: "#03415f", body: "#17cfae", light: "#c2fbe8" },
  },
  sawyer: {
    key: "sawyer", name: "Sawyer", role: "Scheduling agent", seat: "plant", logo: "brand/agents/sawyer.png", mascot: null,
    does: "Recomputes the changeover when a run moves, and guards the lining sequence and the promised dates while you drag — so the cost of a resequence is visible before it is committed rather than at the end of the shift.",
  },
};

/** An agent's profile by name ("Atlas", "atlas"); undefined for an agent the roster does not know. */
export function agentProfile(name: string | null | undefined): AgentProfile | undefined {
  const k = name?.trim().toLowerCase();
  return k && k in AGENT_PROFILES ? AGENT_PROFILES[k as AgentKey] : undefined;
}
