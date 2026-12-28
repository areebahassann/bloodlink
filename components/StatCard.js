export default function StatCard({ number, label }) {
  return (
    <div className="rounded-xl bg-surface p-6 text-center shadow">
      <p className="text-4xl font-bold text-brand-text">{number}</p>
      <p className="mt-1 text-muted">{label}</p>
    </div>
  );
}