export function PageHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="page-heading">
      <div className="kicker">{label}</div>
      <h1>{title}</h1>
    </div>
  );
}
