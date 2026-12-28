import Link from "next/link";

export default function DonorCard({ donor, loggedIn }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{donor.name}</h3>
          <p className="text-sm text-gray-500">{donor.city}</p>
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
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-500">
            Not available
          </span>
        )}
      </div>

      <div className="mt-4 border-t pt-3 text-sm">
        {!loggedIn ? (
          <Link href="/login" className="font-semibold text-brand-600 hover:underline">
            Login to see contact
          </Link>
        ) : donor.phone ? (
          <a href={`tel:${donor.phone}`} className="font-semibold text-brand-600 hover:underline">
            Call: {donor.phone}
          </a>
        ) : (
          <span className="text-gray-400">No phone number added</span>
        )}
      </div>
    </div>
  );
}