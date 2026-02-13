export type UserRole = 'admin' | 'client' | 'public';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: any;
  phoneNumber?: string;
  photoURL?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  shootType: string;
  date: string;
  location: string;
  requirements: string;
  status: 'new' | 'contacted' | 'booked' | 'cancelled';
  createdAt: any;
}

export interface Booking {
  id: string;
  clientId: string;
  leadId?: string;
  shootType: string;
  date: any;
  location: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  totalAmount: number;
  paidAmount: number;
  createdAt: any;
}

export interface Gallery {
  id: string;
  title: string;
  description: string;
  category: 'wedding' | 'portrait' | 'commercial' | 'studio';
  coverImage: string;
  isPrivate: boolean;
  clientId?: string;
  photos: Photo[];
  createdAt: any;
  slug: string;
}

export interface Photo {
  id: string;
  url: string;
  publicId: string;
  width: number;
  height: number;
  tags?: string[];
}

export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  deliverables: string[];
  turnaroundTime: string;
  usageRights: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  coverImage: string;
  author: string;
  status: 'draft' | 'published';
  publishedAt: any;
  slug: string;
  tags: string[];
}
