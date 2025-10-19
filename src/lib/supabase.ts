import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserType = 'customer' | 'owner';

export interface Customer {
  id: string;
  customer_id: string;
  full_name: string;
  phone_number: string;
  age: number;
  address: string;
  created_at: string;
}

export interface Owner {
  id: string;
  owner_id: string;
  pharmacy_name: string;
  address: string;
  phone_number: string;
  created_at: string;
}

export interface Medicine {
  id: string;
  medicine_id: string;
  owner_id: string;
  name: string;
  quantity: number;
  price: number;
  expiry_date: string;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  order_id: string;
  customer_id: string;
  medicine_id: string;
  quantity: number;
  total_price: number;
  status: string;
  created_at: string;
}
