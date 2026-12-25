import { roles, type UserRole } from "@/data/roles";

/** The reader picker: five coloured filters, one in use. */
export function Filters({ role, onChange, legend }: { role: UserRole; onChange: (r: UserRole) => void; legend: string }) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold text-soft">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {roles.map((r) => (
          <label
            key={r.id}
            data-role={r.id}
            className="tint flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border-2 border-rule bg-sheet/0 py-1.5 pl-2 pr-4 font-semibold hover:border-ink has-[:checked]:border-filter has-[:checked]:bg-filter has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
          >
            <input type="radio" name={legend} className="peer sr-only" checked={role === r.id} onChange={() => onChange(r.id)} />
            <span className="h-6 w-6 rounded-full border-[3px] border-[#f7efe0] bg-filter shadow-[0_0_0_1px_hsl(var(--ink)/0.25)]" />
            {r.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
