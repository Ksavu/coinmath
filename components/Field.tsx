export default function Field({ label, value, set, suffix }: { label: string; value: string; set: (v: string) => void; suffix?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="input">
        <input inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(",", "."))} />
        {suffix && <em>{suffix}</em>}
      </div>
    </label>
  );
}
