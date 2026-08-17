export interface AreaInfo {
  id: string;
  name: string;
  tagline: string;
  avgPriceSqFt: string;
  growthRate: string;
  propertyCount: number;
  image: string;
  highlights: string[];
  description: string;
}

export const AREAS_DATA: AreaInfo[] = [
  {
    id: "talegaon-dabhade",
    name: "Talegaon Dabhade",
    tagline: "The historic lakeside township with optimal Pune-Mumbai connectivity",
    avgPriceSqFt: "₹4,600 – ₹5,400 / sq.ft.",
    growthRate: "+9.2% YoY",
    propertyCount: 142,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    highlights: ["Talegaon Railway Station", "Talegaon Lake & Parks", "Reputed Schools & Hospitals", "Pleasant Climate"],
    description: "The core hub offering complete social infrastructure, local rail connectivity to Pune Station/Shivajinagar, and established residential neighborhoods."
  },
  {
    id: "somatane",
    name: "Somatane Phata",
    tagline: "Scenic foothills along the Old Pune-Mumbai Highway",
    avgPriceSqFt: "₹4,800 – ₹5,800 / sq.ft.",
    growthRate: "+11.4% YoY",
    propertyCount: 86,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    highlights: ["Expressway Toll Access", "Gated Villa Communities", "Green Mountain Vistas", "Prati Shirdi Vicinity"],
    description: "Famous for spacious row houses, independent villas, and tranquil residential layouts just 5 minutes from the Mumbai-Pune Expressway entrance."
  },
  {
    id: "vadgaon",
    name: "Vadgaon Maval",
    tagline: "Administrative & commercial nexus with high highway visibility",
    avgPriceSqFt: "₹4,200 – ₹5,100 / sq.ft.",
    growthRate: "+8.7% YoY",
    propertyCount: 64,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    highlights: ["Vadgaon Railway Station", "Maval Tehsil Offices", "Commercial High Street", "Affordable Budget Homes"],
    description: "A bustling sub-center combining affordable starter apartments with high-yield retail and commercial showroom opportunities."
  },
  {
    id: "dehu-road",
    name: "Dehu Road & Cantonment",
    tagline: "Strategic gateway connecting Talegaon to PCMC & Ravet",
    avgPriceSqFt: "₹4,900 – ₹5,700 / sq.ft.",
    growthRate: "+10.1% YoY",
    propertyCount: 78,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    highlights: ["Direct PCMC & Nigdi Link", "Cantonment Green Belts", "Central Railway Junction", "Rapid Rental Demand"],
    description: "Highly sought after by central government employees, defence personnel, and IT commuters due to its immediate proximity to PCMC and Ravet."
  },
  {
    id: "gahunje",
    name: "Gahunje",
    tagline: "Luxury high-rises overlooking the International Cricket Stadium",
    avgPriceSqFt: "₹5,600 – ₹6,800 / sq.ft.",
    growthRate: "+13.5% YoY",
    propertyCount: 52,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    highlights: ["MCA Stadium Frontage", "Direct Expressway Flyover", "Luxury High-rise Penthouses", "15 Mins to Hinjewadi"],
    description: "Talegaon's premier high-end residential belt boasting world-class lifestyle townships, golf/stadium views, and signal-free connectivity to Hinjewadi Phase 1."
  },
  {
    id: "urse",
    name: "Urse & MIDC Belt",
    tagline: "The fastest growing industrial, warehousing & residential micro-market",
    avgPriceSqFt: "₹2,200 – ₹4,500 / sq.ft.",
    growthRate: "+14.8% YoY",
    propertyCount: 95,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    highlights: ["Talegaon MIDC Phase 1 & 2", "Upcoming Ring Road Alignment", "NA Sanctioned Bungalow Plots", "High Capital Appreciation"],
    description: "A hotbed for clear-title NA bungalow plots and industrial warehousing investments driven by major manufacturing MNCs in Talegaon MIDC."
  }
];
