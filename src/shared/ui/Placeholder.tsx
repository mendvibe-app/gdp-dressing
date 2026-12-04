type PlaceholderProps = {
  label: string;
  value: string;
  testId: string;
  tone?: "dark" | "paper";
};

export function Placeholder({ label, value, testId, tone = "paper" }: PlaceholderProps) {
  return (
    <div
      className={tone === "dark" ? "placeholder" : "placeholder paper-placeholder"}
      data-testid={testId}
    >
      <p className="placeholder-label">{label}</p>
      <p>{value}</p>
    </div>
  );
}
