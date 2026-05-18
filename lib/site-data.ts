import {
  Camera,
  CheckCircle2,
  Hammer,
  Map as MapIcon,
  Mountain,
  MoveRight,
  PenTool,
  Ruler,
  ShieldCheck,
  Trees,
  Wrench,
} from "lucide-react";

export const services = [
  {
    title: "Playset Installation",
    description:
      "Professional assembly, leveling, anchoring, and final safety checks for boxed and delivered playsets.",
    icon: Hammer,
  },
  {
    title: "Yard Fit Planning",
    description:
      "A practical layout recommendation based on slope, access, setbacks, drainage, sun, and safe use zones.",
    icon: Ruler,
  },
  {
    title: "Playset Repair",
    description:
      "Board replacement, hardware tightening, swing replacement, safety inspections, and refresh work.",
    icon: Wrench,
  },
  {
    title: "Playset Relocation",
    description:
      "Disassemble, move, rebuild, and tune up playsets across the Denver area.",
    icon: MoveRight,
  },
  {
    title: "Custom Add-ons",
    description:
      "Slides, swings, climbing walls, shade, platforms, and layout changes for growing kids.",
    icon: PenTool,
  },
  {
    title: "Full Custom Playsets",
    description:
      "Cedar-forward play structures designed for unusual yards and long-term backyard use.",
    icon: Trees,
  },
];

export const yardTypes = [
  {
    title: "Small yards",
    description:
      "Compact layouts that keep patios, garden beds, gates, and dog runs usable.",
    metric: "tight footprint",
  },
  {
    title: "Sloped yards",
    description:
      "Leveling plans, stepped platforms, and anchoring strategies for Colorado grades.",
    metric: "grade aware",
  },
  {
    title: "Awkward access",
    description:
      "Planning for tight gates, alleys, fences, townhomes, and difficult carry paths.",
    metric: "gate aware",
  },
  {
    title: "Odd-shaped yards",
    description:
      "Diagonal, corner, and wraparound designs that use the yard you actually have.",
    metric: "custom fit",
  },
];

export const processSteps = [
  "Send photos",
  "Get a yard-fit recommendation",
  "Approve the quote",
  "We install, level, anchor, and inspect",
];

export const faqs = [
  {
    question:
      "Can you install playsets from Costco, Home Depot, Amazon, or Backyard Discovery?",
    answer:
      "Yes. We install many boxed and delivered playsets, including common big-box and online brands. Send the model link or photos of the boxes so we can confirm fit, access, and install requirements.",
  },
  {
    question: "What if my yard is sloped?",
    answer:
      "Sloped yards are a core use case. We review grade, drainage, level play zones, anchoring, and whether the selected set makes sense before quoting the install.",
  },
  {
    question: "Can you help me pick a playset before I buy it?",
    answer:
      "Yes. Yard-fit planning can help you avoid buying a set that is too wide, too tall, hard to access, or poorly matched to your slope and safe-use area.",
  },
  {
    question: "Do you repair old playsets?",
    answer:
      "Yes. We can inspect, tighten, refresh, and repair many existing playsets depending on condition, parts availability, and whether the structure is still safe to keep in service.",
  },
  {
    question: "Can you move a playset from one house to another?",
    answer:
      "Often, yes. We can evaluate disassembly, transport, rebuild, leveling, anchoring, and any repair work needed after the move.",
  },
  {
    question: "Do you build fully custom playsets?",
    answer:
      "Fully custom builds are planned as the company grows. Today, the focus is installation, yard-fit planning, repairs, relocations, and custom add-ons.",
  },
  {
    question: "Do you handle ground prep?",
    answer:
      "We can handle practical prep tied to the install, including leveling recommendations, placement planning, anchoring, and surfacing guidance. Larger excavation or landscaping needs can be scoped during quoting.",
  },
  {
    question: "How fast can installation happen before a birthday or event?",
    answer:
      "Timing depends on schedule, weather, playset complexity, and whether the site is ready. Send photos and the event date early so we can give you a realistic path.",
  },
];

export const galleryItems = [
  "Slope-ready cedar platform",
  "Compact corner play zone",
  "Relocated backyard set",
  "Climbing wall add-on",
  "Narrow-yard layout",
  "Repair and refresh",
];

export const trustItems = [
  "Boxed kit installs",
  "Sloped yard solutions",
  "Small yard layouts",
  "Repairs & relocations",
  "Custom add-ons",
];

export const parentProblems = [
  "The yard is too small for the playset you want.",
  "The yard is sloped and every flat spot is already spoken for.",
  "The gate, alley, fence, or side-yard access is awkward.",
  "The big-box installer looked at the yard and said no.",
  "The boxes arrived and assembly turned into a second job.",
  "A birthday or event is coming up and the set needs to be safe, level, and solid.",
];

export const addOns = [
  "Extra swings",
  "Rock walls",
  "Monkey bars",
  "Shade panels",
  "Telescope and steering wheel kits",
  "Safer access steps",
  "Platform adjustments",
  "Anchor and hardware upgrades",
];

export const qualityChecks = [
  {
    title: "Level where it matters",
    description:
      "We look at grade, landing zones, ladder angles, and platform height so the structure works with the yard.",
    icon: Ruler,
  },
  {
    title: "Anchored for real use",
    description:
      "Installations are tightened, anchored, and checked for movement before kids start climbing.",
    icon: ShieldCheck,
  },
  {
    title: "Photo-first quoting",
    description:
      "Good photos help us flag access, slope, surface, and fit problems before install day.",
    icon: Camera,
  },
  {
    title: "Final inspection",
    description:
      "Hardware, swings, slides, ladders, and high-use areas get a final pass before we call it complete.",
    icon: CheckCircle2,
  },
];

export const navItems = [
  { href: "/services", label: "Services" },
  { href: "/yard-types", label: "Yard Types" },
  { href: "/custom-playsets", label: "Custom" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const adminNavItems = [
  { href: "/admin", label: "Overview", icon: ShieldCheck },
  { href: "/admin/leads", label: "Leads", icon: MapIcon },
  { href: "/admin/settings", label: "Settings", icon: Mountain },
];
