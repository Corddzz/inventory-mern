const Field = ({ label, children }) => {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-base-content/70">{label}</span>
      {children}
    </label>
  );
};

export default Field;
