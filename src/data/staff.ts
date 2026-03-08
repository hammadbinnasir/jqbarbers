
export interface Service {
  name: string;
  price: string;
  duration: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
  services: Service[];
}

export const staffMembers: StaffMember[] = [
  {
    id: "abdul",
    name: "Abdul",
    role: "Senior Barber",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop",
    quote: "Sharp cuts, good vibes.",
    services: [
      { name: "Skinfade", price: "£21.00", duration: "30min" },
      { name: "Scissor Cut", price: "£21.00", duration: "35min" },
      { name: "Classic Haircut", price: "£19.00", duration: "25min" },
      { name: "Skin fade and Beard", price: "£32.00", duration: "45min" },
      { name: "Classic Haircut and Beard", price: "£29.00", duration: "40min" },
      { name: "Long Haircut (shoulder length)", price: "£30.00", duration: "40min" },
      { name: "Child (U 12)", price: "£17.00", duration: "25min" },
      { name: "Beard Treatment", price: "£15.00", duration: "15min" },
      { name: "Facial steam, Haircut & Beard Trim, Hot towel", price: "£65.00", duration: "1h 15min" },
      { name: "Face wax", price: "£8.00", duration: "15min" },
      { name: "Face Mask", price: "£8.00", duration: "10min" },
      { name: "Head Wash and Styling", price: "£5.00", duration: "10min" },
      { name: "Hot towel", price: "£5.00", duration: "5min" }
    ]
  },
  {
    id: "albert",
    name: "Albert",
    role: "Senior Barber",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
    quote: "Detail oriented grooming.",
    services: [
      { name: "Skinfade", price: "£21.00", duration: "30min" },
      { name: "Classic Haircut", price: "£19.00", duration: "25min" },
      { name: "Skin fade and Beard", price: "£32.00", duration: "45min" },
      { name: "Classic Haircut & Beard", price: "£29.00", duration: "40min" },
      { name: "Beard Treatment", price: "£15.00", duration: "15min" },
      { name: "Child (U12)", price: "£17.00", duration: "25min" },
    ]
  },
  {
    id: "feri",
    name: "Feri",
    role: "Barber",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop",
    quote: "Traditional techniques, modern style.",
    services: [
      { name: "Skinfade", price: "£21.00", duration: "30min" },
      { name: "Classic Haircut", price: "£19.00", duration: "25min" },
      { name: "Skin fade and Beard", price: "£32.00", duration: "45min" },
      { name: "Classic Haircut & Beard", price: "£29.00", duration: "40min" },
      { name: "Beard Treatment", price: "£15.00", duration: "15min" },
      { name: "Child (U12)", price: "£17.00", duration: "25min" },
    ]
  },
  {
    id: "aland",
    name: "Aland",
    role: "Barber",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1974&auto=format&fit=crop",
    quote: "Fresh fades every time.",
    services: [
      { name: "Skinfade", price: "£21.00", duration: "30min" },
      { name: "Classic Haircut", price: "£19.00", duration: "25min" },
      { name: "Skin fade and Beard", price: "£32.00", duration: "45min" },
      { name: "Classic Haircut & Beard", price: "£29.00", duration: "40min" },
      { name: "Beard Treatment", price: "£15.00", duration: "15min" },
      { name: "Child (U12)", price: "£17.00", duration: "25min" },
    ]
  }
];
