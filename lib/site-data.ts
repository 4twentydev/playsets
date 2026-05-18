import {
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
    title: "Playset installation",
    description:
      "Professional assembly, anchoring, leveling, and final safety checks for new playsets.",
    icon: Hammer,
  },
  {
    title: "Yard-fit planning",
    description:
      "We map access, slope, setbacks, drainage, sun, and safe use zones before the build.",
    icon: Ruler,
  },
  {
    title: "Playset repair",
    description:
      "Replace worn boards, tighten hardware, restore swings, and extend the life of existing sets.",
    icon: Wrench,
  },
  {
    title: "Playset relocation",
    description:
      "Disassemble, move, rebuild, and tune up playsets across the Denver area.",
    icon: MoveRight,
  },
  {
    title: "Custom add-ons",
    description:
      "Slides, swings, climbing walls, shade, platforms, and layout changes for growing families.",
    icon: PenTool,
  },
  {
    title: "Future custom builds",
    description:
      "Cedar-forward play structures designed for unusual yards and long-term backyard use.",
    icon: Trees,
  },
];

export const yardTypes = [
  {
    title: "Small yards",
    description:
      "Compact playset layouts that protect usable patio, garden, and dog-run space.",
    metric: "tight footprint",
  },
  {
    title: "Sloped yards",
    description:
      "Leveling plans, stepped platforms, and anchoring strategies for Colorado grades.",
    metric: "grade aware",
  },
  {
    title: "Narrow side yards",
    description:
      "Access-conscious layouts for townhomes, alleys, fences, and hard-to-reach installs.",
    metric: "access first",
  },
  {
    title: "Odd-shaped yards",
    description:
      "Diagonal, corner, and wraparound designs that use the yard you actually have.",
    metric: "custom fit",
  },
];

export const processSteps = [
  "Send yard photos and basic measurements.",
  "We assess slope, access, surface, and play zones.",
  "You get a clear quote with fit recommendations.",
  "We install, repair, relocate, or upgrade the set.",
];

export const faqs = [
  {
    question: "Do you work with sloped yards?",
    answer:
      "Yes. Sloped and awkward yards are central to the business. We plan leveling, anchoring, and layout before recommending a set.",
  },
  {
    question: "Can you move a used playset?",
    answer:
      "Yes. We can disassemble, transport, rebuild, and inspect many existing playsets depending on condition and access.",
  },
  {
    question: "Do you sell custom playsets today?",
    answer:
      "Full custom builds are planned as the company grows. The initial focus is installation, repair, relocation, add-ons, and yard-fit planning.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "The initial service area is Denver and nearby Colorado communities. Longer trips can be reviewed during quoting.",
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
