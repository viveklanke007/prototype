export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  content: string;
  propertyPurchased: string;
  verifiedBuyer: boolean;
  avatar: string;
}

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Amit Kulkarni",
    role: "Senior Project Lead, IT Professional",
    location: "Talegaon Dabhade",
    rating: 5,
    content: "Very professional and helpful throughout our entire home search. Rahul and Sneha understood exactly what we needed: quiet surroundings, good school proximity for our daughter, and quick rail access for my commute to Pune. The documentation and bank loan process were completely transparent.",
    propertyPurchased: "2 BHK Lakeview Apartment",
    verifiedBuyer: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-2",
    name: "Priya Joshi",
    role: "Architect & Interior Designer",
    location: "Somatane Phata",
    rating: 5,
    content: "The process was remarkably simple and transparent. Unlike typical aggressive brokers, the team at Talegaon Properties gave us honest advice regarding title clearances and future infrastructure in Somatane. We bought our independent bungalow plot with total peace of mind.",
    propertyPurchased: "3 BHK Garden Villa",
    verifiedBuyer: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-3",
    name: "Dr. Rajesh More",
    role: "Senior Consultant Physician",
    location: "Gahunje - Talegaon",
    rating: 5,
    content: "I was looking for an investment property near the expressway that would generate strong rental demand from industrial executives. Talegaon Properties shortlisted three excellent high-return options, arranged smooth site visits on Sunday, and helped negotiate a great deal.",
    propertyPurchased: "Commercial Highway Retail Space",
    verifiedBuyer: true,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
  }
];
