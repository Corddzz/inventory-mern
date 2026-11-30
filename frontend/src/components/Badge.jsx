const Badge = ({ category }) => {
  const styles = {
    Equipment: "badge-info badge-soft",
    Consumables: "badge-warning badge-soft",
    Tools: "badge-secondary badge-soft",
  };

  return (
    <span className={`badge badge-sm ${styles[category] ?? "badge-ghost"}`}>
      {category}
    </span>
  );
};

export default Badge;
