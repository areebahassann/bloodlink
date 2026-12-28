import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "./LogoutButton";
import ThemeToggle from "./ThemeToggle";

const dashboardLinks = {
  admin: { href: "/admin", label: "Admin Panel" },
  worker: { href: "/worker", label: "Hospital Dashboard" },
  user: { href: "/dashboard", label: "My Dashboard" },
};

export default async function Navbar() {
  const session = await getSession();
  const dashboard = session ? dashboardLinks[session.role] : null;

  return (
    <nav className="bg-brand-600 text-white dark:bg-brand-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-xl font-bold">
          BloodLink
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link href="/donors">Donors</Link>
          <Link href="/requests">Requests</Link>
          <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
          <ThemeToggle />
          {session ? (
            <>
              {dashboard && <Link href={dashboard.href}>{dashboard.label}</Link>}
              <span className="font-semibold">Hi, {session.name}</span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link
                href="/register"
                className="rounded bg-white px-3 py-1 font-semibold text-brand-900"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}