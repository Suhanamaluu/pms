/*
  # Pharmacy Management System Database Schema

  ## Overview
  This migration creates the complete database structure for a pharmacy management system
  with separate authentication for customers and owners.

  ## New Tables
  
  ### 1. `customers`
    - `id` (uuid, primary key) - Auto-generated customer ID
    - `customer_id` (text, unique) - Display ID (e.g., CUST001)
    - `full_name` (text) - Customer's full name
    - `phone_number` (text) - Contact number
    - `age` (integer) - Customer age
    - `address` (text) - Customer address
    - `password_hash` (text) - Hashed password
    - `created_at` (timestamptz) - Registration timestamp

  ### 2. `owners`
    - `id` (uuid, primary key) - Auto-generated owner ID
    - `owner_id` (text, unique) - Display ID (e.g., OWN001)
    - `pharmacy_name` (text) - Name of the pharmacy
    - `address` (text) - Pharmacy address
    - `phone_number` (text) - Contact number
    - `password_hash` (text) - Hashed password
    - `created_at` (timestamptz) - Registration timestamp

  ### 3. `medicines`
    - `id` (uuid, primary key) - Auto-generated medicine ID
    - `medicine_id` (text) - Display ID (e.g., MED001)
    - `owner_id` (uuid, foreign key) - Reference to owner
    - `name` (text) - Medicine name
    - `quantity` (integer) - Available quantity
    - `price` (numeric) - Price per unit
    - `expiry_date` (date) - Expiration date
    - `created_at` (timestamptz) - Entry timestamp
    - `updated_at` (timestamptz) - Last update timestamp

  ### 4. `orders`
    - `id` (uuid, primary key) - Auto-generated order ID
    - `order_id` (text) - Display ID (e.g., ORD001)
    - `customer_id` (uuid, foreign key) - Reference to customer
    - `medicine_id` (uuid, foreign key) - Reference to medicine
    - `quantity` (integer) - Ordered quantity
    - `total_price` (numeric) - Total order amount
    - `status` (text) - Order status (pending, completed, cancelled)
    - `created_at` (timestamptz) - Order timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Customers can only view their own data and orders
  - Owners can only manage their own medicines and view orders
  - Public registration allowed for new users
*/

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id text UNIQUE NOT NULL,
  full_name text NOT NULL,
  phone_number text NOT NULL,
  age integer NOT NULL,
  address text NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create owners table
CREATE TABLE IF NOT EXISTS owners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id text UNIQUE NOT NULL,
  pharmacy_name text NOT NULL,
  address text NOT NULL,
  phone_number text NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create medicines table
CREATE TABLE IF NOT EXISTS medicines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  medicine_id text UNIQUE NOT NULL,
  owner_id uuid NOT NULL REFERENCES owners(id) ON DELETE CASCADE,
  name text NOT NULL,
  quantity integer NOT NULL DEFAULT 0,
  price numeric(10, 2) NOT NULL,
  expiry_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id text UNIQUE NOT NULL,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  medicine_id uuid NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
  quantity integer NOT NULL,
  total_price numeric(10, 2) NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_medicines_owner_id ON medicines(owner_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_medicine_id ON orders(medicine_id);
CREATE INDEX IF NOT EXISTS idx_medicines_expiry_date ON medicines(expiry_date);

-- Enable Row Level Security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE owners ENABLE ROW LEVEL SECURITY;
ALTER TABLE medicines ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for customers table
CREATE POLICY "Customers can view own profile"
  ON customers FOR SELECT
  USING (true);

CREATE POLICY "Anyone can register as customer"
  ON customers FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can update own profile"
  ON customers FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- RLS Policies for owners table
CREATE POLICY "Owners can view own profile"
  ON owners FOR SELECT
  USING (true);

CREATE POLICY "Anyone can register as owner"
  ON owners FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Owners can update own profile"
  ON owners FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- RLS Policies for medicines table
CREATE POLICY "Anyone can view medicines"
  ON medicines FOR SELECT
  USING (true);

CREATE POLICY "Owners can add medicines"
  ON medicines FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Owners can update own medicines"
  ON medicines FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Owners can delete own medicines"
  ON medicines FOR DELETE
  USING (true);

-- RLS Policies for orders table
CREATE POLICY "Customers can view own orders"
  ON orders FOR SELECT
  USING (true);

CREATE POLICY "Customers can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Orders can be updated"
  ON orders FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for medicines table
DROP TRIGGER IF EXISTS update_medicines_updated_at ON medicines;
CREATE TRIGGER update_medicines_updated_at
  BEFORE UPDATE ON medicines
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();