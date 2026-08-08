import Link from "next/link";

export function CampsiteFilters({
  states,
  tags,
}: {
  states: string[];
  tags: string[];
}) {
  return (
    <form
      method="GET"
      action="/campsites"
      className="flex flex-wrap items-end gap-4 rounded-lg border bg-card p-4"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="state" className="text-xs font-medium text-muted-foreground">
          State
        </label>
        <select
          id="state"
          name="state"
          defaultValue=""
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Any state</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="tag" className="text-xs font-medium text-muted-foreground">
          Tag
        </label>
        <select
          id="tag"
          name="tag"
          defaultValue=""
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Any tag</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="difficulty" className="text-xs font-medium text-muted-foreground">
          Difficulty
        </label>
        <select
          id="difficulty"
          name="difficulty"
          defaultValue=""
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Any difficulty</option>
          <option value="LV1">Lv1 — Rookie-friendly</option>
          <option value="LV2">Lv2 — Intermediate</option>
          <option value="LV3">Lv3 — Professional</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="maxPrice" className="text-xs font-medium text-muted-foreground">
          Max price/night (RM)
        </label>
        <input
          id="maxPrice"
          name="maxPrice"
          type="number"
          min={0}
          placeholder="Any"
          className="h-9 w-32 rounded-md border border-input bg-background px-3 text-sm"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="guests" className="text-xs font-medium text-muted-foreground">
          Guests
        </label>
        <input
          id="guests"
          name="guests"
          type="number"
          min={1}
          placeholder="Any"
          className="h-9 w-24 rounded-md border border-input bg-background px-3 text-sm"
        />
      </div>

      <button
        type="submit"
        className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Search
      </button>
      <Link
        href="/campsites"
        className="h-9 rounded-md border px-4 text-sm font-medium leading-9 hover:bg-muted"
      >
        Clear
      </Link>
    </form>
  );
}
