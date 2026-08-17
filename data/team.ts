export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  phone: string;
  whatsapp: string;
  email: string;
  image: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rahul-patil",
    name: "Rahul Patil",
    role: "Founder & Senior Property Consultant",
    experience: "14+ Years in Maval & Talegaon Real Estate",
    specialization: "Residential Resale, New Builder Bookings & Land Clearances",
    phone: "+91 98220 44551",
    whatsapp: "+919822044551",
    email: "rahul.patil@talegaonproperties.in",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    bio: "Born and raised in Talegaon Dabhade, Rahul brings unmatched grassroots knowledge of local land titles, collector approvals, and upcoming developmental corridors."
  },
  {
    id: "sneha-deshmukh",
    name: "Sneha Deshmukh",
    role: "Head of Residential Advisory & Client Relations",
    experience: "9+ Years in Pune & PCMC Real Estate",
    specialization: "First-time Homebuyer Guidance & Home Loan Coordination",
    phone: "+91 98220 44552",
    whatsapp: "+919822044552",
    email: "sneha.deshmukh@talegaonproperties.in",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Sneha specializes in helping families discover homes that match their budget, schooling needs, and lifestyle aspirations with zero stress."
  },
  {
    id: "vikram-shinde",
    name: "Vikram Shinde",
    role: "Commercial & High-Value Investment Specialist",
    experience: "11+ Years in Industrial & Commercial Realty",
    specialization: "Talegaon MIDC Commercial, Warehousing & Gated Plots",
    phone: "+91 98220 44553",
    whatsapp: "+919822044553",
    email: "vikram.shinde@talegaonproperties.in",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    bio: "Vikram assists corporate investors, NRI clients, and retail businesses in identifying high-yield commercial spaces and appreciating NA land assets."
  }
];
