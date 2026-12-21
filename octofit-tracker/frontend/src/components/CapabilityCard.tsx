type Props = {
  title: string;
  description: string;
  status?: string;
  alert?: string;
};

export function CapabilityCard({ title, description, status, alert }: Props) {
  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {status && <p role="status">{status}</p>}
        {alert && <p role="alert">{alert}</p>}
      </div>
    </section>
  );
}
