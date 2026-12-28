import Link from "next/link";
import StatCard from "@/components/StatCard";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const steps = [
  { title: "Create an account", text: "Sign up as a donor or as someone who needs blood." },
  { title: "Search", text: "Find donors by blood group and city." },
  { title: "Contact", text: "Send a request and get help quickly." },
];

export default function Home() {
  return (
    <div className="bg-surface text-foreground">
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-background py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-extrabold md:text-6xl">
            Find a blood donor <span className="text-brand-600">in minutes</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            BloodLink connects people who need blood with donors near them.
            No more searching in WhatsApp groups.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/donors"
              className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
            >
              Find a Donor
            </Link>
            <Link
              href="/requests"
              className="rounded-lg border border-brand-600 px-6 py-3 font-semibold text-brand-600 hover:bg-brand-50"
            >
              Request Blood
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard number="120+" label="Registered donors" />
          <StatCard number="45" label="Requests fulfilled" />
          <StatCard number="8" label="Blood groups covered" />
        </div>
      </section>

      {/* How it works */}
<section className="bg-cream py-12">        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-3xl font-bold">How it works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-xl bg-surface p-6 shadow">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blood groups */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">Search by blood group</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {bloodGroups.map((group) => (
            <Link
              key={group}
              href={`/donors?group=${encodeURIComponent(group)}`}
              className="rounded-xl border-2 border-brand-200 py-6 text-center text-2xl font-bold text-brand-600 hover:bg-brand-600 hover:text-white"
            >
              {group}
            </Link>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-brand-600 py-12 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to save a life?</h2>
        <p className="mt-2">Become a donor today. It takes less than a minute.</p>
        <Link
          href="/register"
className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-brand-900 hover:brightness-110"        >
          Register as a Donor
        </Link>
      </section>
    </div>
  );
}