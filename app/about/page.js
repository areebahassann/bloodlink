import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About BloodLink"
        subtitle="Why we built this and how it helps."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p>Donors list will come here.</p>
      </div>
    </div>
  );
}