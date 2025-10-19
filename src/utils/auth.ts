import { supabase } from '../lib/supabase';

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function generateCustomerId(): Promise<string> {
  const { data, error } = await supabase
    .from('customers')
    .select('customer_id')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  if (!data) {
    return 'CUST001';
  }

  const lastId = data.customer_id;
  const numPart = parseInt(lastId.replace('CUST', ''));
  const newNum = numPart + 1;
  return `CUST${newNum.toString().padStart(3, '0')}`;
}

export async function generateOwnerId(): Promise<string> {
  const { data, error } = await supabase
    .from('owners')
    .select('owner_id')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  if (!data) {
    return 'OWN001';
  }

  const lastId = data.owner_id;
  const numPart = parseInt(lastId.replace('OWN', ''));
  const newNum = numPart + 1;
  return `OWN${newNum.toString().padStart(3, '0')}`;
}

export async function generateMedicineId(): Promise<string> {
  const { data, error } = await supabase
    .from('medicines')
    .select('medicine_id')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  if (!data) {
    return 'MED001';
  }

  const lastId = data.medicine_id;
  const numPart = parseInt(lastId.replace('MED', ''));
  const newNum = numPart + 1;
  return `MED${newNum.toString().padStart(3, '0')}`;
}

export async function generateOrderId(): Promise<string> {
  const { data, error } = await supabase
    .from('orders')
    .select('order_id')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  if (!data) {
    return 'ORD001';
  }

  const lastId = data.order_id;
  const numPart = parseInt(lastId.replace('ORD', ''));
  const newNum = numPart + 1;
  return `ORD${newNum.toString().padStart(3, '0')}`;
}
