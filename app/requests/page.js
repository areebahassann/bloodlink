import Link from "next/link";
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
        <div className="mb-6 flex justify-end">
          <Link
            href="/requests/new"
            className="rounded-lg bg-brand-600 px-5 py-2 font-semibold text-white hover:bg-brand-700"
          >
            + Post a Request
          </Link>
        </div>
        <RequestList />
      </div>
    </div>
  );
}