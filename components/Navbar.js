import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-red-600 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold">
          BloodLink
        </Link>
        <div className="flex gap-4 text-sm">
          <Link href="/donors">Donors</Link>
          <Link href="/requests">Requests</Link>
          <Link href="/about">About</Link>
          <Link href="/login">Login</Link>
        </div>
      </div>
    </nav>
  );
}