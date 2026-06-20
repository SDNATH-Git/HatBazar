export type Farmer = {
  id: string;
  name: string;
  nameEn: string;
  location: string;
  avatar: string;
  coverImage: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  totalSales: number;
  joinedYear: number;
  specialty: string[];
  story: string;
  landSize: string;
  farmingMethod: string;
};

export type Product = {
  id: string;
  name: string;
  nameEn: string;
  farmerId: string;
  farmerName: string;
  category: string;
  channel: 'direct' | 'supershop';
  price: number;
  unit: string;
  stock: number;
  rating: number;
  reviewCount: number;
  freshness: string;
  image: string;
  description: string;
  badge: string;
  marketPrice: number;
};

export type Review = {
  name: string;
  location: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
};

export const farmers: Farmer[] = [
  {
    id: 'ali',
    name: 'মোহাম্মদ আলী',
    nameEn: 'Mohammad Ali',
    location: 'সীতাকুণ্ড, চট্টগ্রাম',
    avatar: 'https://i.pravatar.cc/150?img=11',
    coverImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800',
    verified: true,
    rating: 4.9,
    reviewCount: 143,
    totalSales: 312,
    joinedYear: 2023,
    specialty: ['টমেটো', 'বেগুন', 'ফুলকপি'],
    story:
      'আমি ১৫ বছর ধরে সীতাকুণ্ডে জৈব সবজি চাষ করছি। কোনো রাসায়নিক সার বা ফরমালিন ব্যবহার করি না। HatBazar-এর মাধ্যমে এখন সরাসরি ঢাকা ও চট্টগ্রামের ক্রেতাদের কাছে পৌঁছাতে পারছি — দাম আমি নিজেই ঠিক করি।',
    landSize: '৫ বিঘা',
    farmingMethod: 'জৈব (Organic)',
  },
  {
    id: 'karim',
    name: 'আব্দুল করিম',
    nameEn: 'Abdul Karim',
    location: 'মীরসরাই, চট্টগ্রাম',
    avatar: 'https://i.pravatar.cc/150?img=33',
    coverImage: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
    verified: true,
    rating: 4.7,
    reviewCount: 89,
    totalSales: 198,
    joinedYear: 2023,
    specialty: ['আলু', 'পেঁয়াজ', 'রসুন'],
    story:
      'মীরসরাইয়ের কৃষক হিসেবে আমি সবসময় চেয়েছি ন্যায্য দাম পেতে। HatBazar আমাকে সেই সুযোগ দিয়েছে।',
    landSize: '৩ বিঘা',
    farmingMethod: 'প্রচলিত (Traditional)',
  },
  {
    id: 'fatema',
    name: 'ফাতেমা বেগম',
    nameEn: 'Fatema Begum',
    location: 'হাটহাজারী, চট্টগ্রাম',
    avatar: 'https://i.pravatar.cc/150?img=47',
    coverImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
    verified: true,
    rating: 4.8,
    reviewCount: 67,
    totalSales: 145,
    joinedYear: 2024,
    specialty: ['পেঁপে', 'কলা', 'আম'],
    story:
      'HatBazar আমার মতো নারী কৃষকদের জন্য এক নতুন দিগন্ত খুলে দিয়েছে। এখন ঘরে বসেই ব্যবসা করতে পারি।',
    landSize: '২ বিঘা',
    farmingMethod: 'জৈব (Organic)',
  },
];

export const products: Product[] = [
  {
    id: 'tomato',
    name: 'সীতাকুণ্ডের টমেটো',
    nameEn: 'Sitakunda Tomato',
    farmerId: 'ali',
    farmerName: 'মোহাম্মদ আলী',
    category: 'সবজি',
    channel: 'direct',
    price: 45,
    unit: 'কেজি',
    stock: 18,
    rating: 4.8,
    reviewCount: 56,
    freshness: 'আজ সংগ্রহ করা',
    image: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=400',
    description:
      'সীতাকুণ্ডের পাহাড়ি এলাকায় জৈব পদ্ধতিতে চাষ করা তাজা টমেটো। কোনো রাসায়নিক বা ফরমালিন ব্যবহার করা হয়নি।',
    badge: 'জৈব',
    marketPrice: 65,
  },
  {
    id: 'cauliflower',
    name: 'দেশি ফুলকপি',
    nameEn: 'Local Cauliflower',
    farmerId: 'ali',
    farmerName: 'মোহাম্মদ আলী',
    category: 'সবজি',
    channel: 'direct',
    price: 35,
    unit: 'পিস',
    stock: 25,
    rating: 4.7,
    reviewCount: 34,
    freshness: 'আজ সংগ্রহ করা',
    image: 'https://images.unsplash.com/photo-1568584711271-6c929fb49b60?w=400',
    description: 'তাজা দেশি ফুলকপি — রান্নার জন্য আদর্শ।',
    badge: 'তাজা',
    marketPrice: 50,
  },
  {
    id: 'potato',
    name: 'মীরসরাইয়ের আলু',
    nameEn: 'Mirsarai Potato',
    farmerId: 'karim',
    farmerName: 'আব্দুল করিম',
    category: 'সবজি',
    channel: 'supershop',
    price: 30,
    unit: 'কেজি',
    stock: 50,
    rating: 4.6,
    reviewCount: 78,
    freshness: 'গতকাল সংগ্রহ',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400',
    description: 'মীরসরাইয়ের বিখ্যাত আলু — সারা বছর পাওয়া যায়।',
    badge: 'SuperShop',
    marketPrice: 38,
  },
  {
    id: 'papaya',
    name: 'হাটহাজারীর পেঁপে',
    nameEn: 'Hathazari Papaya',
    farmerId: 'fatema',
    farmerName: 'ফাতেমা বেগম',
    category: 'ফল',
    channel: 'direct',
    price: 25,
    unit: 'কেজি',
    stock: 12,
    rating: 4.9,
    reviewCount: 41,
    freshness: 'আজ সংগ্রহ করা',
    image: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=400',
    description: 'পাকা মিষ্টি পেঁপে — ফাতেমা বেগমের জৈব বাগান থেকে।',
    badge: 'জৈব',
    marketPrice: 35,
  },
  {
    id: 'eggplant',
    name: 'দেশি বেগুন',
    nameEn: 'Local Eggplant',
    farmerId: 'ali',
    farmerName: 'মোহাম্মদ আলী',
    category: 'সবজি',
    channel: 'direct',
    price: 40,
    unit: 'কেজি',
    stock: 8,
    rating: 4.7,
    reviewCount: 29,
    freshness: 'আজ সংগ্রহ করা',
    image: 'https://images.unsplash.com/photo-1638364773505-f3a4e94c6bfb?w=400',
    description: 'রান্নায় ব্যবহারের জন্য তাজা দেশি বেগুন।',
    badge: 'তাজা',
    marketPrice: 55,
  },
  {
    id: 'banana',
    name: 'সাগর কলা',
    nameEn: 'Sagor Banana',
    farmerId: 'fatema',
    farmerName: 'ফাতেমা বেগম',
    category: 'ফল',
    channel: 'direct',
    price: 60,
    unit: 'ডজন',
    stock: 20,
    rating: 4.8,
    reviewCount: 52,
    freshness: 'গতকাল সংগ্রহ',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    description: 'মিষ্টি সুস্বাদু সাগর কলা — হাটহাজারীর খামার থেকে সরাসরি।',
    badge: 'জৈব',
    marketPrice: 80,
  },
];

export const reviews: Review[] = [
  {
    name: 'রহিমা বেগম',
    location: 'পাহাড়তলী',
    role: 'ক্রেতা',
    rating: 5,
    comment:
      'অসাধারণ সবজি! বাজারের চেয়ে অনেক তাজা এবং দামও কম। ফরমালিনের ভয় নেই।',
    avatar: 'https://i.pravatar.cc/60?img=5',
  },
  {
    name: 'কামাল হোসেন',
    location: 'আগ্রাবাদ',
    role: 'ক্রেতা',
    rating: 5,
    comment:
      'Escrow পেমেন্ট সিস্টেম দারুণ। ডেলিভারি না হওয়া পর্যন্ত টাকা নিরাপদ — এই বিশ্বাসটাই আমাকে বারবার অর্ডার করাচ্ছে।',
    avatar: 'https://i.pravatar.cc/60?img=12',
  },
  {
    name: 'মোহাম্মদ আলী',
    location: 'সীতাকুণ্ড',
    role: 'কৃষক',
    rating: 5,
    comment:
      'আগে আমার টমেটো বিক্রি করতে ৩-৪ জন মধ্যস্বত্বভোগীর মধ্য দিয়ে যেত। এখন সরাসরি ক্রেতাদের কাছে পাঠাই, দাম আমিই ঠিক করি।',
    avatar: 'https://i.pravatar.cc/60?img=11',
  },
  {
    name: 'নাসরিন আক্তার',
    location: 'নাসিরাবাদ',
    role: 'ক্রেতা',
    rating: 4,
    comment: 'সকালে অর্ডার করেছিলাম, বিকেলে এসে গেছে। সবজি একদম তাজা।',
    avatar: 'https://i.pravatar.cc/60?img=23',
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getFarmer = (id: string) => farmers.find((f) => f.id === id);
export const getProductsByFarmer = (farmerId: string) =>
  products.filter((p) => p.farmerId === farmerId);
