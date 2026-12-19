const statusStyles = {
  Active: "badge-success",
  Inactive: "badge-error",
  Maintenance: "badge-warning",
  Pending: "badge-info",
  Approved: "badge-success",
  Rejected: "badge-error",
  Published: "badge-primary",
};

const StatusBadge = ({ status, className = "" }) => {
  const badgeStyle = statusStyles[status] || "badge-neutral";

  return (
    <div className={`badge badge-outline gap-2 ${badgeStyle} ${className}`}>
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-50" />
        <span className="relative inline-flex size-2 rounded-full bg-current" />
      </span>

      <span className="font-medium">{status}</span>
    </div>
  );
};

export default StatusBadge;
