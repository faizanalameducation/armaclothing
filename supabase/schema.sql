-- Create admins table
create table if not exists admins (
  id uuid default gen_random_uuid() primary key,
  username text unique not null,
  password_hash text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create products table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  price numeric not null,
  category text not null,
  image_urls text[] default '{}',
  rating numeric default 5,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create size_uploads table
create table if not exists size_uploads (
  id uuid default gen_random_uuid() primary key,
  image_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table admins enable row level security;
alter table products enable row level security;
alter table size_uploads enable row level security;

-- Policies
-- Products: Public read
create policy "Public products are viewable by everyone"
  on products for select
  using ( true );

-- Size Uploads: Public insert (for checkout flow)
create policy "Anyone can upload size reference"
  on size_uploads for insert
  with check ( true );

-- Storage Policies (Run these in SQL Editor or configure in Dashboard)
-- Bucket: 'products' (Public)
-- Bucket: 'size_uploads' (Public)
