-- Schema for mood-music

create extension if not exists pgcrypto; -- for gen_random_uuid()

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password_hash text not null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists user_profile (
  user_id uuid primary key references users(id) on delete cascade,
  display_name text,
  preferences jsonb default '{}'
);

create table if not exists music (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  artist text not null,
  album text,
  duration_seconds int,
  genre text,
  mood_tags text[],
  activity_tags text[],
  cover_url text,
  audio_url text,
  popularity int default 0,
  created_at timestamptz not null default now()
);

create table if not exists playlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  name text not null,
  is_recommendation boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists playlist_tracks (
  playlist_id uuid references playlists(id) on delete cascade,
  track_id uuid references music(id) on delete cascade,
  position int not null,
  primary key (playlist_id, track_id)
);

create table if not exists feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  track_id uuid references music(id) on delete cascade,
  rating int check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);




