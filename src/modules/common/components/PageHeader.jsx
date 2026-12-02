export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="sh-pagehead">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
