import PageHeader from "@/components/PageHeader";
import DonorList from "@/components/DonorList";

export default async function DonorsPage({ searchParams }) {
  const { group } = await searchParams;

  return (
    <div>
      <PageHeader
        title="Find Donors"
        subtitle="Search donors by blood group and city."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DonorList initialGroup={group || ""} />
      </div>
    </div>
  );
}