export default function StatCard({ number, label }) {
  return (
    <div className="rounded-xl bg-white p-6 text-center shadow">
      <p className="text-4xl font-bold text-brand-600">{number}</p>
      <p className="mt-1 text-gray-600">{label}</p>
    </div>
  );
}