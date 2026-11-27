export default function RollingLabel({ children }) {
  return (
    <span className="s-roll-label">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
