# BloodLink

BloodLink is a blood donor finder web app. People who need blood can post a request and find available donors by blood group and city, hospital staff can verify requests, and an admin manages the whole site. It replaces the slow search through WhatsApp groups with one simple place.

## Live Demo

https://bloodlink-tawny.vercel.app

## Screenshots

| Home | Requests |
|---|---|
| ![Home](screenshots/home.png) | ![Requests](screenshots/requests.png) |

| Donors | Admin Panel |
|---|---|
| ![Donors](screenshots/donors.png) | ![Admin](screenshots/admin.png) |

## Features

- Three roles with different pages and actions: **User**, **Worker** (hospital staff) and **Admin**
- Register and login with hashed passwords and cookie based sessions
- Full CRUD on blood requests (create, read, update, delete) with owner and role checks on the server
- Search and filter requests and donors by city and blood group
- Donor profile with availability on/off and profile photo upload
- Phone numbers of donors are visible only to logged in users
- Hospital staff can verify requests and mark them fulfilled
- Admin panel with site statistics, user list, role change and user delete
- About and Contact pages, and a contact form that saves messages in the database
- Loading and error messages for every data fetch
- Responsive layout (mobile and desktop) and dark mode

## Tech Stack

- **Frontend:** HTML, Tailwind CSS, JavaScript (React)
- **Framework:** Next.js (App Router)
- **Database:** Supabase (PostgreSQL)
- **File storage:** Supabase Storage (profile photos)
- **Auth:** bcryptjs for password hashing, jose for JWT sessions
- **Hosting:** Vercel
- **Version control:** Git and GitHub

## User Roles

| Role | What they can do |
|---|---|
| User | Register as a donor, update profile and availability, post, edit and delete own requests |
| Worker | See all requests, verify them, mark them fulfilled or reopen them, edit or delete any request |
| Admin | Everything a worker can do, plus manage users and roles and view site stats |

## Run the Project on Your Computer

1. Clone the repository and install packages

```bash
git clone https://github.com/areebahassann/bloodlink.git
cd bloodlink
npm install
```

2. Create a free project on [Supabase](https://supabase.com)

3. Open the SQL Editor in Supabase and run the file `database/schema.sql`

4. In Supabase go to Storage and create a **public** bucket named `avatars`

5. Create a file named `.env.local` in the project root and add these variables with your own values

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
JWT_SECRET=
```

6. Start the development server

```bash
npm run dev
```

7. Open http://localhost:3000

To make your first admin, register a normal account and then change its `role` to `admin` in the Supabase Table Editor (users table), then log in again.

## Environment Variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public (publishable) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret key, used only on the server |
| `JWT_SECRET` | Random secret used to sign login sessions |

## Project Structure

```
app/
  api/            Route handlers (auth, requests, donors, profile, admin, contact)
  requests/       Requests list, detail page (/requests/[id]) and forms
  donors/         Donors list
  about/ contact/ Information pages
  admin/ worker/ dashboard/    Role based pages
components/       Reusable components (Navbar, Footer, cards, forms, lists)
lib/              Database clients and auth helpers
database/         SQL schema
screenshots/      Images used in this README
```

## Team

- Areeba Hassan(24-NTU-CS-FL-1248)
- Aiza Asif(24-NTU-CS-FL-1245)