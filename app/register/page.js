import PageHeader from "@/components/PageHeader";

export default function RegisterPage() {
  return (
    <div>
      <PageHeader
        title="Create Account"
        subtitle="Join BloodLink as a donor or as someone who needs blood."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p>Donors list will come here.</p>
      </div>
    </div>
  );
}