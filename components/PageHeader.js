export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-brand-50 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-bold text-brand-text">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>
      </div>
    </div>
  );
}