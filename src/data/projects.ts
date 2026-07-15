export interface ProjectStats {
  value: string;
  units: string;
  timeline: string;
  sold: string;
}

export interface Project {
  slug: string;
  name: string;
  city: string;
  type: string;
  image: string;
  gallery: string[];
  stats: ProjectStats;
  badge: string;
  badgeColor: string;
  floors: string;
  highlights: string[];
  description: string;
  deliverables: string[];
}

export const projectsData: Project[] = [
  {
    slug: "elysium-towers",
    name: "Elysium Towers",
    city: "Mumbai — Bandra Kurla Complex",
    type: "Ultra-Luxury Residential",
    image: "/tower1.jpg",
    gallery: ["/tower1.jpg", "/lobby.jpg", "/skyline.jpg"],
    stats: { value: "₹280 Cr", units: "48 Units", timeline: "18 Months", sold: "100%" },
    badge: "SOLD OUT", 
    badgeColor: "#22c55e",
    floors: "42 Floors",
    highlights: ["Zero sub-brokering", "SalesOS™ powered", "Launched & closed"],
    description: "Elysium Towers represents the pinnacle of ultra-luxury living in the heart of BKC. PROPSMART was mandated to handle the exclusive sales of this iconic 42-story tower. Through a highly targeted, invite-only pre-launch strategy leveraging our proprietary HNI network, we achieved 100% inventory clearance in just 18 months, with an average transaction value exceeding ₹12 Cr.",
    deliverables: [
      "End-to-end CRM implementation (SalesOS™)",
      "Bespoke pricing strategy resulting in 8% premium over market average",
      "Exclusive HNI preview events",
      "Comprehensive buyer legal and documentation support"
    ]
  },
  {
    slug: "aura-sky-residences",
    name: "Aura Sky Residences",
    city: "Pune — Kharadi IT Hub",
    type: "Premium Residential Complex",
    image: "/tower2.jpg",
    gallery: ["/tower2.jpg", "/lobby.jpg", "/skyline.jpg"],
    stats: { value: "₹420 Cr", units: "312 Units", timeline: "22 Months", sold: "94%" },
    badge: "LIVE MANDATE", 
    badgeColor: "#d4b96a",
    floors: "3 Towers, 28F each",
    highlights: ["Dedicated 12-member team", "Real-time CRM", "Above-ask pricing"],
    description: "A sprawling premium residential complex in Pune's fastest-growing IT corridor. The developer approached PROPSMART after struggling with a fragmented broker network that diluted the brand value and resulted in inconsistent pricing. We took over as the exclusive sole selling partner, deploying a 12-member dedicated sales squad on-site to execute a strict real estate sole selling mandate Pune.",
    deliverables: [
      "Replacement of 50+ local brokers with a single, accountable PROPSMART team",
      "Revamped digital acquisition funnel reducing CPL by 40%",
      "Structured site-visit protocols increasing conversion from 2% to 5.5%"
    ]
  },
  {
    slug: "the-aquila",
    name: "The Aquila",
    city: "Pune — Wakad",
    type: "Luxury Highrise",
    image: "/tower3.jpg",
    gallery: ["/tower3.jpg", "/lobby.jpg", "/skyline.jpg"],
    stats: { value: "₹165 Cr", units: "96 Units", timeline: "14 Months", sold: "100%" },
    badge: "SOLD OUT", 
    badgeColor: "#22c55e",
    floors: "35 Floors",
    highlights: ["Fastest closure", "HNI buyer network", "12% above ask"],
    description: "The Aquila is a testament to the power of a unified sales strategy. This luxury highrise required a distinct positioning in a crowded Wakad market. PROPSMART executed a precision data-driven campaign, identifying high-intent upgrade buyers. The result was our fastest closure on record—14 months from launch to final registration.",
    deliverables: [
      "Data-backed initial pricing strategy maximizing developer ROI",
      "Zero channel partner commissions, saving the developer 3% on top-line revenue",
      "Creation of an immersive on-site sales gallery experience"
    ]
  },
];
