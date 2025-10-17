export interface Domain {
  id: string;
  domain_name: string;
  extension: string;
  price: number;
  is_available: boolean;
  is_premium: boolean;
  owner_id?: string;
  purchased_at?: string;
  expires_at?: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  domain_id?: string;
  product_type: 'domain' | 'hosting' | 'ssl' | 'email';
  price: number;
  metadata: Record<string, any>;
  created_at: string;
  domain?: Domain;
}

export interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  stripe_payment_id?: string;
  stripe_session_id?: string;
  items: any[];
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  company?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface SupportTicket {
  id: string;
  user_id: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  updated_at: string;
}
