-- Univsync schema (Postgres)

-- Extensions (for uuid)
create extension if not exists "pgcrypto";

-- Profiles
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text,
  avatar_url text,
  bio text,
  sync_points int default 0,
  role text default 'student',
  created_at timestamptz default now()
);

-- Projects
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  author_id uuid references profiles(id) on delete set null,
  tags text[],
  sync_score int default 0,
  repo_url text,
  live_url text,
  created_at timestamptz default now()
);

-- Tests
create table if not exists tests (
  id uuid primary key default gen_random_uuid(),
  title text,
  duration int,
  difficulty text,
  created_at timestamptz default now()
);

-- Test attempts
create table if not exists test_attempts (
  id uuid primary key default gen_random_uuid(),
  test_id uuid references tests(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  score int,
  taken_at timestamptz default now()
);

-- Events
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  starts_at timestamptz,
  ends_at timestamptz,
  location text,
  created_at timestamptz default now()
);