import PageHeader from "@/components/PageHeader";

export default function RequestsPage() {
  return (
    <div>
      <PageHeader
        title="Blood Requests"
        subtitle="See who needs blood right now, or post a new request."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p>Donors list will come here.</p>
      </div>
    </div>
  );
}