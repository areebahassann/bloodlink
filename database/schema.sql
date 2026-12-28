create table users (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'user',
  city text,
  blood_group text,
  phone text,
  is_available boolean not null default true,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table users enable row level security;

create table blood_requests (
  id bigint generated always as identity primary key,
  patient_name text not null,
  blood_group text not null,
  units int not null default 1,
  city text not null,
  hospital text,
  urgency text not null default 'normal',
  status text not null default 'open',
  requester_id bigint references users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table blood_requests enable row level security;

create policy "Anyone can read requests"
on blood_requests for select
using (true);

create table contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table contact_messages enable row level security;