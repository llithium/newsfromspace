type SpinnerProps = {
  className?: string;
  label?: string;
  size?: "default" | "large";
};

export default function Spinner({
  className = "",
  label,
  size = "default",
}: SpinnerProps) {
  return (
    <div
      aria-label={label ?? "Loading"}
      className={`spinner ${className}`}
      role="status"
    >
      <span
        aria-hidden="true"
        className={`spinner__ring spinner__ring--${size}`}
      />
      {label ? <span className="spinner__label">{label}</span> : null}
    </div>
  );
}
