/* Generated from the supply-chain portal (Navanta-AI/navanta-supply-chain, demo @ ff3f33c): for every company pack,
 * src/companies/<pack>/data/chat-prompts.ts promptsForPage(persona, the seat's route) with each prompt's written answer,
 * src/types/persona.ts (people, agents) and the pack's seatNames / seatRoutes / hiddenSeats / hasPlant; plus Baladna's own
 * Plant 3 app (src/baladna/data/chat-agents.ts, src/baladna/types/persona.ts). Prompts without an `answer` draft a
 * message or open a flow in the portal, so they carry none here. */
import { ArrowBendUpRight, ArrowsLeftRight, CalendarCheck, ChartLineUp, Clock, ClockCounterClockwise, Coins, Compass, Drop, FileX, Flask, Gauge, Hourglass, MapPinLine, Note, Package, PhoneCall, PlusCircle, Scales, Swap, Target, Timer, TrendDown, TrendUp, Truck, Warning, WarningCircle } from '@phosphor-icons/react'
import type { ChatPrompt } from '@navanta-ai/design-system'

export interface PersonaSeat {
  pack: string
  company: string
  persona: string
  name: string
  role: string
  agent: string
  intro: string
  prompts: ChatPrompt[]
  /** Prompt label → the agent's written answer (note, then the rows). */
  answers: Record<string, string>
}

export const PERSONA_SEATS: PersonaSeat[] = [
  {
    pack: "allison", company: "Allison Transmission", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "allison", company: "Allison Transmission", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "allison", company: "Allison Transmission", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "allison", company: "Allison Transmission", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "allison", company: "Allison Transmission", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the customer", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: The fleet wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver"},
  },
  {
    pack: "baladna", company: "Navanta PPDS", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "baladna", company: "Navanta PPDS", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "baladna", company: "Navanta PPDS", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "baladna", company: "Navanta PPDS", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "baladna", company: "Navanta PPDS", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the customer", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: The fleet wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver"},
  },
  {
    pack: "fossil", company: "Fossil Group", persona: "executive", name: "Selena", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "fossil", company: "Fossil Group", persona: "planner", name: "Britney", role: "Deployment Planner", agent: "Iris",
    intro: "13 SKUs need their weeks of supply raised. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Weeks of supply", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Weeks of supply": "The weeks follow the lead time, and five suppliers' lead times moved.\n\n- **Why now**: Reorder lead time Jan – Mar to Jun – Aug: Renley +15 days, Peaceful Time +13, Kasso +10, Red Gain +9, Coming Technologies +5\n- **Effect**: A longer window to cover — the rise in weeks, to the half week, goes on the SKU's ABC × XYZ weeks at its DC\n- **Where it lands**: The October buy is sized on the new weeks: Feb – Apr ÷ 13 × weeks, less stock at landing", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "fossilretail", company: "Fossil Group · Retail", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "fossilretail", company: "Fossil Group · Retail", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "fossilretail", company: "Fossil Group · Retail", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "fossilretail", company: "Fossil Group · Retail", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "fossilretail", company: "Fossil Group · Retail", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the customer", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: The fleet wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver"},
  },
  {
    pack: "greif", company: "Greif", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "greif", company: "Greif", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "greif", company: "Greif", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "3 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "greif", company: "Greif", persona: "plant", name: "Rowan", role: "Production Scheduler", agent: "Sawyer",
    intro: "The board for the La Porte lines. Ask me:",
    prompts: [{ label: "What does a resequence cost?", icon: Coins }, { label: "Which line is the constraint?", icon: Gauge }, { label: "What breaks a promised fill date?", icon: CalendarCheck }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "greif", company: "Greif", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "greif", company: "Greif", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the customer", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **Plant MES**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: The fleet wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver"},
  },
  {
    pack: "hmtx", company: "HMTX Industries", persona: "executive", name: "Laura", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book — Home Depot, trade and commercial. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "hmtx", company: "HMTX Industries", persona: "buyer", name: "David", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "5 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Rincon's Sterling Oak cover ends about 28 Nov, six days before PO-4500004463 lands on 4 Dec\n- **Service**: SO-0000001463 — 1,120 cartons to Home Depot SDC 5150, backordered in full to 6 Dec, past its 30 Nov must-arrive\n- **Money**: No FOB change at $26.40 a carton; the cost is the second-source container and the dock re-booking", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "hmtx", company: "HMTX Industries", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cartons from Calhoun or LAX to Rincon — no purchase, days not months, same shade lot\n- **Backorder**: Hold the order for the late PO and agree the new date — what SO-0000001463 does, because nothing else covers Sterling Oak\n- **Re-promise**: Move the date — free to HMTX, and a Home Depot chargeback if it misses the window", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: Jiangsu's production quote went 35 → 45 days for about three months\n- **Effect**: Every SKU on that press line needs more cover at Rincon to hold the same in-stock\n- **Constraint**: Buys step in pallets of 56 cartons and 40' HCs of 1,120 — a figure the factory cannot load is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: DC-to-DC truckload only, against a second-source container\n- **Risk**: The shade lot has to match what the receiving DC already holds, or one Home Depot order mixes two lots\n- **Speed**: Two to four days inside the network, against 75 to 120 days door to door", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "hmtx", company: "HMTX Industries", persona: "csr", name: "Monica", role: "Customer Service Rep", agent: "Christy",
    intro: "6 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "hmtx", company: "HMTX Industries", persona: "logistics", name: "Jason", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads to watch — late carriers and charges that raised the cost to serve. Ask me:",
    prompts: [{ label: "How ETAs reach us", icon: MapPinLine }, { label: "Carrier partners", icon: Truck }, { label: "What gets highlighted", icon: ArrowBendUpRight }],
    answers: {"How ETAs reach us": "HMTX runs no trucks and books nothing. A load gets its carrier, tracking number and ETA only once it ships.\n\n- **Before it ships**: The expected date off the order — no carrier, no tracking number yet\n- **Carrier ETA**: Off the carrier's tracking page by PRO or container number, from the moment it ships\n- **ETA slipped**: When the carrier's date moves past the dock appointment, it lands in the action center\n- **So**: Tova tells the account the new ETA by email and SMS before it finds out from an empty dock", "Carrier partners": "HMTX runs no trucks. Every load goes with one of these, or ships supplier direct.\n\n- **Truckload**: Arrive Logistics — Home Depot top-ups out of Rincon\n- **LTL**: Estes Express, Central Transport and FedEx Freight — the trade, and heavy homedepot.com orders\n- **Parcel**: FedEx Ground — homedepot.com orders under a pallet\n- **Port and ocean**: J.B. Hunt drayage; CMA CGM, Maersk and Evergreen on the water", "What gets highlighted": "The action center is a watch list. Nothing on it needs booking or approving.\n\n- **ETA slipped**: A carrier running late — the new ETA, the old one, and who Tova told\n- **Cost raised**: A carrier charge on top of the rate: a recovery truck, a chassis surcharge, a liftgate, damage handling\n- **Customers**: Tova tells them on its own — email and SMS, and a call to a Home Depot DC's inbound team when a must-arrive date is at stake"},
  },
  {
    pack: "lowes", company: "Lowe's Pro Supply", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "lowes", company: "Lowe's Pro Supply", persona: "planner", name: "Maya", role: "Deployment Planner", agent: "Iris",
    intro: "7 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "navanta", company: "Navanta Supply Chain", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "navanta", company: "Navanta Supply Chain", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "navanta", company: "Navanta Supply Chain", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "navanta", company: "Navanta Supply Chain", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "navanta", company: "Navanta Supply Chain", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the customer", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: The fleet wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver"},
  },
  {
    pack: "target", company: "Target", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "target", company: "Target", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "target", company: "Target", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "target", company: "Target", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "target", company: "Target", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the customer", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: The fleet wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver"},
  },
  {
    pack: "totalenergies", company: "TotalEnergies", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "One supplier stopped — what did each seat do?", icon: Compass }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "totalenergies", company: "TotalEnergies", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "2 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "totalenergies", company: "TotalEnergies", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "I checked all 13 impacted lines for a transfer from nearby sites — 3 can be recovered by transfer, and one needs a stocking policy for its approved substitute. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "totalenergies", company: "TotalEnergies", persona: "plant", name: "Rowan", role: "Production Scheduler", agent: "Sawyer",
    intro: "The maintenance plan across the four assets. Ask me:",
    prompts: [{ label: "What is holding a job?", icon: Gauge }, { label: "What does a resequence cost?", icon: Coins }, { label: "What needs an authority?", icon: CalendarCheck }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "totalenergies", company: "TotalEnergies", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "Mercer routed 6 expedites and PO-4463's substitute, and Iris approved 3 transfers — 6 loads to book. Ask me:",
    prompts: [{ label: "Mercer's routes", icon: ArrowBendUpRight }, { label: "Iris's transfers", icon: Truck }, { label: "Freight and cost", icon: MapPinLine }, { label: "Warn the platform", icon: Note }],
    answers: {"Mercer's routes": "6 expedites built at the Teesside works, which did not burn, and PO-4463's substitute cleared under MOC-4463.\n\n- **LD-70511**: PO-4467 for WO-44118 · Air · Teesside assembly → Elgin-Franklin · last leg full — expedite by vessel\n- **LD-70553**: PO-4463 lines 40, 90, 100, 110, 60 on one flight · Air · Teesside assembly → Culzean · 8 days door to door\n- **LD-4463**: PO-4463 line 10 for WO-4463 · Road · Kvaerner Trim Services → Culzean · substitute KVT-50-600-LF2, lands in 19 days", "Iris's transfers": "Spares moved between platforms, each from a site that can spare one without going under its own cover.\n\n- **LD-70525**: PO-4463 line 50 for WO-44121 · Supply vessel · Elgin-Franklin → Culzean · 5 days\n- **LD-70532**: PO-4463 line 70 for WO-44122 · Supply vessel · Martin Linge → Culzean · 5 days\n- **LD-70539**: PO-4463 line 20 for WO-4463 · Supply vessel · Elgin-Franklin → Culzean · 5 days", "Freight and cost": "What the 6 loads cost to move, against the delay they keep off the jobs.\n\n- **Freight**: £22,933 across the 6 loads, on each load's cost to serve\n- **Delay kept off**: £3,820,280 on the jobs they feed, each job — and each shutdown — once\n- **Space**: The transfers go on the supply-vessel rota; the expedites fly from Teesside to Aberdeen and join it, and K-2101's valve takes a hot-shot for its last leg"},
  },
  {
    pack: "whitecap", company: "Lowe's Commerce Solutions", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "whitecap", company: "Lowe's Commerce Solutions", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "whitecap", company: "Lowe's Commerce Solutions", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "7 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Levels step in MOQ multiples — a figure the plant cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "whitecap", company: "Lowe's Commerce Solutions", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "The whole book of what WC Sourcing sells. Ask me:",
    prompts: [{ label: "Where is this SKU exposed?", icon: Package }, { label: "Which styles are slow movers?", icon: TrendDown }, { label: "Compare colourways on a style", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "williamssonoma", company: "UnifyApps", persona: "executive", name: "Dana", role: "VP, Supply Chain", agent: "Atlas",
    intro: "The month across the whole book. Ask me:",
    prompts: [{ label: "Where is revenue against plan?", icon: Compass }, { label: "Is landed cost beating plan?", icon: Compass }, { label: "Is working capital inside policy?", icon: Warning }, { label: "Where is forecast accuracy weakest?", icon: Compass }, { label: "What is holding inventory turns back?", icon: ChartLineUp }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "williamssonoma", company: "UnifyApps", persona: "buyer", name: "Marcus", role: "Buyer / Commodity Manager", agent: "Mercer",
    intro: "4 purchase orders need a decision. Ask me:",
    prompts: [{ label: "Chase a supplier", icon: PhoneCall }, { label: "Lead time impact", icon: Gauge }, { label: "Draft an update", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Lead time impact": "What the +10 days actually costs, downstream of you.\n\n- **Planning**: Six SKUs fall short of cover — safety stock has to rise on all of them\n- **Service**: Four account orders move, two of them against booked crews\n- **Money**: No unit-cost change; the cost is the re-promise and the expedites it triggers", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "williamssonoma", company: "UnifyApps", persona: "planner", name: "Priya", role: "Deployment Planner", agent: "Iris",
    intro: "6 SKUs are short of cover. Ask me:",
    prompts: [{ label: "Cover the gap", icon: Package }, { label: "Safety stock", icon: Gauge }, { label: "Transfer options", icon: Swap }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Cover the gap": "Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a DC that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it", "Safety stock": "The level is a function of the lead time, which just moved.\n\n- **Why now**: The supplier lead time went out 10 days for the next three months\n- **Effect**: Every SKU on that source needs more cover to hold the same service level\n- **Constraint**: Orders step in case-pack multiples — a figure the maker cannot ship is no figure", "Transfer options": "What a transfer costs and what it risks.\n\n- **Cost**: DC-to-DC freight only, against a full expedite\n- **Risk**: Colour, and on food the freshness date, have to match, or the receiving DC cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound", "Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "williamssonoma", company: "UnifyApps", persona: "csr", name: "Daniela", role: "Customer Service Rep", agent: "Christy",
    intro: "5 lines need you. Ask me:",
    prompts: [{ label: "Draft an update", icon: Note }, { label: "Offer alternates", icon: Swap }, { label: "Open a claim", icon: Note }, { label: "Recent activity", icon: ClockCounterClockwise }],
    answers: {"Recent activity": "Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected accounts\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt"},
  },
  {
    pack: "williamssonoma", company: "UnifyApps", persona: "logistics", name: "Terrence", role: "Logistics Coordinator", agent: "Tova",
    intro: "6 loads need you. Ask me:",
    prompts: [{ label: "Reconcile ETAs", icon: MapPinLine }, { label: "Dedicated vs bought", icon: Truck }, { label: "Recovery options", icon: ArrowBendUpRight }, { label: "Warn the account", icon: Note }],
    answers: {"Reconcile ETAs": "Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call", "Dedicated vs bought": "Own truck against purchased, on real cost rather than habit.\n\n- **Own truck**: Driver hours, fuel and the backhaul it gives up\n- **Purchased**: Lane rate, plus detention and accessorials that surface at audit\n- **Rule**: WSI Home Delivery wins where a backhaul exists; hired wins on a one-way spike", "Recovery options": "When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the account finding out from the driver"},
  },
  {
    pack: "baladna-app", company: "Baladna (Plant 3 app)", persona: "planner", name: "Fresh planner", role: "Category planner · Fresh, Plant 3", agent: "Sawyer",
    intro: "The fresh plan for the week, read live. Ask me:",
    prompts: [{ label: "Simulate: Pasteuriser-1 stops (SCADA). What are my options?", icon: WarningCircle }, { label: "Can we lift filler utilisation towards 85%?", icon: TrendUp }, { label: "How can I use AVE-4’s spare time on Mon?", icon: Clock }, { label: "Which orders are at risk for loading, and why?", icon: Truck }, { label: "What does the new banana SKU still need?", icon: PlusCircle }],
    answers: {},
  },
  {
    pack: "baladna-app", company: "Baladna (Plant 3 app)", persona: "uht", name: "UHT planner", role: "Category planner · UHT, cream and LL juice", agent: "Sawyer",
    intro: "The UHT, cream and juice plan, read live. Ask me:",
    prompts: [{ label: "Where is the UHT plan tight this week?", icon: Gauge }, { label: "Can we lift filler utilisation towards 85%?", icon: TrendUp }, { label: "Which fill runs wait for UHT SFG, and why?", icon: Hourglass }, { label: "Which UHT SFGs have no recipe in SAP?", icon: FileX }, { label: "How should I settle the CIP clash with fresh?", icon: ArrowsLeftRight }],
    answers: {},
  },
  {
    pack: "baladna-app", company: "Baladna (Plant 3 app)", persona: "plant", name: "Plant supervisor", role: "Plant 3 · all categories", agent: "Sawyer",
    intro: "Both plans across Plant 3. Ask me:",
    prompts: [{ label: "Why was schedule attainment 92% yesterday?", icon: Target }, { label: "Where is the UHT plan tight this week?", icon: Gauge }, { label: "How do the planners usually settle CIP clashes?", icon: Scales }],
    answers: {},
  },
  {
    pack: "baladna-app", company: "Baladna (Plant 3 app)", persona: "line", name: "Line supervisor · AVE", role: "Filling · AVE-1 to AVE-5", agent: "Sawyer",
    intro: "Your AVE lines this shift. Ask me:",
    prompts: [{ label: "When is the next CIP on my lines?", icon: Drop }, { label: "Is the SFG ready for AVE-4’s next run?", icon: Flask }, { label: "Why does Sawyer say AVE-2 will finish late?", icon: Timer }],
    answers: {},
  },
  {
    pack: "baladna-app", company: "Baladna (Plant 3 app)", persona: "line2", name: "Line supervisor · cups", role: "Filling · Trepko-6/7/8, Synerlink-10, Amtech-9, AVE Jar-15, Whitesteel-17, Veemag", agent: "Sawyer",
    intro: "Your cup lines this shift. Ask me:",
    prompts: [{ label: "When is the next CIP on my lines?", icon: Drop }, { label: "Is the SFG ready for Trepko-7’s next run?", icon: Flask }, { label: "Why is Trepko-7 running slow?", icon: Timer }],
    answers: {},
  },
]
