import PageHeader from "@/components/PageHeader";
import RequestForm from "@/components/RequestForm";

export default function NewRequestPage() {
  return (
    <div>
      <PageHeader
        title="Post a Blood Request"
        subtitle="Fill in the details so donors can find you."
      />
      <div className="mx-auto max-w-2xl px-4 py-8">
        <RequestForm />
      </div>
    </div>
  );
}