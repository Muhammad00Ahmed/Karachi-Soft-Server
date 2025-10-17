/*
  # KarachiSoft Database Schema

  ## Overview
  Creates the complete database structure for KarachiSoft domain sales platform including:
  - User profiles and authentication
  - Domain inventory and purchases
  - Shopping cart functionality
  - Order management and payment tracking
  - Support tickets

  ## New Tables

  ### `profiles`
  - `id` (uuid, primary key, references auth.users)
  - `email` (text)
  - `full_name` (text)
  - `company` (text, nullable)
  - `phone` (text, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `domains`
  - `id` (uuid, primary key)
  - `domain_name` (text, unique)
  - `extension` (text) - e.g., .com, .pk, .net
  - `price` (decimal)
  - `is_available` (boolean)
  - `is_premium` (boolean)
  - `owner_id` (uuid, nullable, references profiles)
  - `purchased_at` (timestamptz, nullable)
  - `expires_at` (timestamptz, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `cart_items`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `domain_id` (uuid, references domains)
  - `product_type` (text) - domain, hosting, ssl, email
  - `price` (decimal)
  - `metadata` (jsonb) - additional product details
  - `created_at` (timestamptz)

  ### `orders`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `total_amount` (decimal)
  - `status` (text) - pending, completed, failed, refunded
  - `stripe_payment_id` (text, nullable)
  - `stripe_session_id` (text, nullable)
  - `items` (jsonb) - order line items
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `support_tickets`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `subject` (text)
  - `message` (text)
  - `status` (text) - open, in_progress, resolved, closed
  - `priority` (text) - low, medium, high
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Users can read/update their own profile
  - Users can view available domains
  - Users can manage their own cart items
  - Users can view their own orders
  - Users can create and view their own support tickets
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  company text,
  phone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create domains table
CREATE TABLE IF NOT EXISTS domains (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  domain_name text UNIQUE NOT NULL,
  extension text NOT NULL,
  price decimal(10,2) NOT NULL,
  is_available boolean DEFAULT true,
  is_premium boolean DEFAULT false,
  owner_id uuid REFERENCES profiles(id),
  purchased_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE domains ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available domains"
  ON domains FOR SELECT
  TO authenticated, anon
  USING (is_available = true OR owner_id = auth.uid());

CREATE POLICY "Users can view owned domains"
  ON domains FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid());

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  domain_id uuid REFERENCES domains(id) ON DELETE CASCADE,
  product_type text NOT NULL,
  price decimal(10,2) NOT NULL,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cart items"
  ON cart_items FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cart items"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own cart items"
  ON cart_items FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  total_amount decimal(10,2) NOT NULL,
  status text DEFAULT 'pending',
  stripe_payment_id text,
  stripe_session_id text,
  items jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create support_tickets table
CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'open',
  priority text DEFAULT 'medium',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tickets"
  ON support_tickets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own tickets"
  ON support_tickets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_domains_available ON domains(is_available);
CREATE INDEX IF NOT EXISTS idx_domains_owner ON domains(owner_id);
CREATE INDEX IF NOT EXISTS idx_cart_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_tickets_user ON support_tickets(user_id);