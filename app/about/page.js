import Link from "next/link";
import PageHeader from "@/components/PageHeader";

const steps = [
  {
    title: "Create an account",
    text: "Sign up as a donor or as someone who needs blood. It takes less than a minute.",
  },
  {
    title: "Search or post",
    text: "Search donors by blood group and city, or post a blood request with all the details.",
  },
  {
    title: "Get verified and connected",
    text: "Hospital staff verify requests, and logged in users can call available donors directly.",
  },
];

const roles = [
  {
    title: "User",
    text: "Registers as a donor, keeps availability updated, and posts blood requests.",
  },
  {
    title: "Worker",
    text: "Hospital or blood bank staff who verify requests and mark them fulfilled.",
  },
  {
    title: "Admin",
    text: "Manages users and roles, and watches the overall site statistics.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About BloodLink"
        subtitle="Why we built this and how it helps."
      />

      <div className="mx-auto max-w-4xl space-y-12 px-4 py-10">
        <section>
          <h2 className="text-2xl font-bold">The problem</h2>
          <p className="mt-3 text-muted">
            When someone needs blood urgently, families often spend hours in
            WhatsApp groups and phone calls looking for a donor with the right
            blood group in the right city. Messages get lost, numbers are
            outdated, and time is the one thing patients do not have.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Our solution</h2>
          <p className="mt-3 text-muted">
            BloodLink puts everything in one place. Donors register once with
            their blood group, city and availability. People in need can search
            donors, post a request, and get help from verified hospital staff.
          </p>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold">How it works</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-xl border bg-surface p-5 shadow-sm">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold">Who uses BloodLink</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {roles.map((role) => (
              <div key={role.title} className="rounded-xl border bg-surface p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-brand-600">{role.title}</h3>
                <p className="mt-2 text-sm text-muted">{role.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-brand-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold">Have a question or an idea?</h2>
          <p className="mt-2">We would love to hear from you.</p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-brand-900 hover:brightness-110"
          >
            Contact us
          </Link>
        </section>
      </div>
    </div>
  );
}