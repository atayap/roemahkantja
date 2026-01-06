export interface MenuCategory {
  id: string;
  label: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  featured: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'non-coffee', label: 'Non-Coffee' },
  { id: 'signature', label: 'Signature' },
  { id: 'food', label: 'Food' },
  { id: 'snacks', label: 'Snacks' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  {
    id: 1,
    name: "Caffe Latte",
    description: "Espresso with steamed milk and a thin layer of foam.",
    price: "28k",
    category: "coffee",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Caffe_Latte.jpg",
    featured: true
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso with equal parts steamed milk and milk foam.",
    price: "28k",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: 3,
    name: "Americano",
    description: "Espresso diluted with hot water.",
    price: "24k",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: 4,
    name: "V60 Manual Brew",
    description: "Pour-over method showcasing the true notes of the bean.",
    price: "32k",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
    featured: false
  },

  // Non-Coffee
  {
    id: 5,
    name: "Matcha Latte",
    description: "Premium Japanese matcha with steamed milk.",
    price: "30k",
    category: "non-coffee",
    image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: 6,
    name: "Chocolate",
    description: "Rich dark chocolate with creamy milk.",
    price: "28k",
    category: "non-coffee",
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=80&w=800",
    featured: false
  },

  // Signature
  {
    id: 7,
    name: "Es Kopi Kantja",
    description: "Our signature palm sugar iced coffee. Creamy and bold.",
    price: "25k",
    category: "signature",
    image: "https://jasindo.co.id/uploads/media/otwgs4vrqfbvvy30ymyeelsug-kopijpg",
    featured: true
  },
  {
    id: 8,
    name: "Berry Hibiscus",
    description: "Refreshing hibiscus tea with mixed berry notes.",
    price: "28k",
    category: "signature",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    featured: true
  },

  // Food
  {
    id: 9,
    name: "Kantja Fried Rice",
    description: "Special fried rice with chicken katsu and sunny side up.",
    price: "35k",
    category: "food",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: 10,
    name: "Carbonara Pasta",
    description: "Creamy pasta with smoked beef and parmesan cheese.",
    price: "38k",
    category: "food",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=800",
    featured: false
  },

  // Snacks
  {
    id: 11,
    name: "Mix Platter",
    description: "Sausage, french fries, and chicken nuggets.",
    price: "32k",
    category: "snacks",
    image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: 12,
    name: "Churros",
    description: "Fried dough pastry with cinnamon sugar and chocolate dip.",
    price: "22k",
    category: "snacks",
    image: "https://images.unsplash.com/photo-1624374053855-653c39179d63?auto=format&fit=crop&q=80&w=800",
    featured: true
  }
];

export const GALLERY_IMAGES: string[] = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800", // Interior
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800", // Coffee pouring
  "https://thecoolmom.co/wp-content/uploads/2022/08/slow-ibiza-_okIzHheWus-unsplash-2-1024x768.jpg", // Outdoor vibes
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800", // Beans
  "https://www.thespruceeats.com/thmb/HJrjMfXdLGHbgMhnM0fMkDx9XPQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/what-is-espresso-765702-hero-03_cropped-ffbc0c7cf45a46ff846843040c8f370c.jpg", // Espresso
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800"  // Friends gathering
];

export const CONTACT_INFO = {
  address: "Temple Highway 316",
  hours: "08.00 - 23.00",
  phone: "+62 812-3456-7890", // Placeholder
  whatsapp: "https://wa.me/6281234567890", // Placeholder
  instagram: "https://instagram.com/roemahkantja", // Placeholder
  maps: "https://goo.gl/maps/placeholder" // Placeholder
};
