const Status = ({ status = "" }) => {
  const styles = {
    Good: "badge-success badge-soft",
    Defective: "badge-error badge-soft",
  };

  return (
    <span className={`badge badge-sm ${styles[status] ?? "badge-ghost"}`}>
      {status}
    </span>
  );
};

export default Status;
