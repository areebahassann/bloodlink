import Image from "next/image";
import Link from "next/link";

export default function DonorCard({ donor, loggedIn }) {
  return (
    <div className="rounded-xl border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {donor.avatar_url ? (
            <Image
              src={donor.avatar_url}
              alt={donor.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-text">
              {donor.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h3 className="text-lg font-semibold">{donor.name}</h3>
            <p className="text-sm text-muted">{donor.city}</p>
          </div>
        </div>
        <span className="rounded-lg bg-brand-600 px-3 py-1 text-lg font-bold text-white">
          {donor.blood_group}
        </span>
      </div>

      <div className="mt-4">
        {donor.is_available ? (
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            Available
          </span>
        ) : (
          <span className="rounded-full bg-subtle px-3 py-1 text-sm font-semibold text-muted">
            Not available
          </span>
        )}
      </div>

      <div className="mt-4 border-t pt-3 text-sm">
        {!loggedIn ? (
          <Link href="/login" className="font-semibold text-brand-text hover:underline">
            Login to see contact
          </Link>
        ) : donor.phone ? (
          <a
            href={`tel:${donor.phone}`}
            className="font-semibold text-brand-text hover:underline"
          >
            Call: {donor.phone}
          </a>
        ) : (
          <span className="text-muted">No phone number added</span>
        )}
      </div>
    </div>
  );
}