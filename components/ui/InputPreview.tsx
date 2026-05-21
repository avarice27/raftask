export function InputPreview({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-muted">{label}</span>
      <input className="h-11 w-full rounded-2xl border border-line bg-paper px-3 text-sm" readOnly value={value} />
    </label>
  );
}
