import PageHeader from "@/components/PageHeader";
import RequestList from "@/components/RequestList";

export default function RequestsPage() {
  return (
    <div>
      <PageHeader
        title="Blood Requests"
        subtitle="See who needs blood right now, or post a new request."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <RequestList />
      </div>
    </div>
  );
}