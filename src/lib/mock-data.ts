export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  location: string;
  city: string;
  host: string;
  hostAvatar: string;
  seats: number;
  seatsAvailable: number;
  image: string;
  price: string;
}

export const categories = [
  { name: "Tech", icon: "💻", color: "bg-primary/10 text-primary" },
  { name: "Business", icon: "📊", color: "bg-accent/10 text-accent" },
  { name: "Creative", icon: "🎨", color: "bg-success/10 text-success" },
  { name: "Networking", icon: "🤝", color: "bg-warm/10 text-warm" },
];

export const events: Event[] = [
  {
    id: "1",
    title: "AI & Machine Learning Workshop",
    description: "Dive deep into practical AI applications. Learn to build and deploy ML models with hands-on exercises. Perfect for developers looking to expand their skillset in the rapidly growing AI field.",
    category: "Tech",
    date: "Mar 15, 2026",
    time: "10:00 AM - 2:00 PM",
    location: "Innovation Hub, Downtown",
    city: "San Francisco",
    host: "Sarah Chen",
    hostAvatar: "SC",
    seats: 30,
    seatsAvailable: 12,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
    price: "Free",
  },
  {
    id: "2",
    title: "Startup Pitch Night",
    description: "Present your startup idea to a panel of experienced investors and mentors. Get real feedback, connect with potential co-founders, and learn what it takes to build a successful business from scratch.",
    category: "Business",
    date: "Mar 18, 2026",
    time: "6:00 PM - 9:00 PM",
    location: "WeWork Soma",
    city: "San Francisco",
    host: "Marcus Johnson",
    hostAvatar: "MJ",
    seats: 50,
    seatsAvailable: 23,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
    price: "$15",
  },
  {
    id: "3",
    title: "Watercolor Painting for Beginners",
    description: "Learn the fundamentals of watercolor painting in this relaxed, beginner-friendly workshop. All materials provided. Walk away with your first completed painting and new creative skills.",
    category: "Creative",
    date: "Mar 20, 2026",
    time: "2:00 PM - 5:00 PM",
    location: "Art Studio Loft",
    city: "New York",
    host: "Emma Rodriguez",
    hostAvatar: "ER",
    seats: 15,
    seatsAvailable: 5,
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=400&fit=crop",
    price: "$25",
  },
  {
    id: "4",
    title: "Professional Networking Mixer",
    description: "Connect with professionals from various industries in a casual, structured networking event. Speed networking rounds followed by open mingling with drinks and appetizers.",
    category: "Networking",
    date: "Mar 22, 2026",
    time: "7:00 PM - 10:00 PM",
    location: "The Grand Hotel Ballroom",
    city: "Chicago",
    host: "David Park",
    hostAvatar: "DP",
    seats: 100,
    seatsAvailable: 45,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop",
    price: "$10",
  },
  {
    id: "5",
    title: "React & TypeScript Masterclass",
    description: "Level up your frontend skills with this intensive workshop covering advanced React patterns, TypeScript best practices, and modern state management techniques.",
    category: "Tech",
    date: "Mar 25, 2026",
    time: "9:00 AM - 4:00 PM",
    location: "Tech Campus Building A",
    city: "Austin",
    host: "Alex Kim",
    hostAvatar: "AK",
    seats: 25,
    seatsAvailable: 8,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
    price: "Free",
  },
  {
    id: "6",
    title: "Financial Literacy Bootcamp",
    description: "Master personal finance, investing basics, and wealth-building strategies in this comprehensive half-day bootcamp designed for young professionals.",
    category: "Business",
    date: "Mar 28, 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Community Center",
    city: "Los Angeles",
    host: "Nina Patel",
    hostAvatar: "NP",
    seats: 40,
    seatsAvailable: 18,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    price: "$20",
  },
];
