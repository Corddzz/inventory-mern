const Card = ({ label, value, valueColor = "text-base-content", sub }) => {
  return (
    <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
      <div className="stat-title">{label}</div>
      <div className={`stat-value text-2xl ${valueColor}`}>{value}</div>
      <div className="stat-desc">{sub}</div>
    </div>
  );
};

export default Card;
