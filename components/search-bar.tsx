import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Filters } from "@/lib/jobspipe";

export function SearchBar({ filters }: { filters: Filters }) {
  return (
    <form
      method="GET"
      action="/"
      className="flex flex-col gap-3 rounded-xl border bg-card p-3 shadow-xs sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          name="q"
          defaultValue={filters.q ?? ""}
          placeholder="Role or keyword (e.g. backend, react)"
          className="h-10 pl-9"
          aria-label="Search roles"
        />
      </div>
      <Input
        name="location"
        defaultValue={filters.location ?? ""}
        placeholder="Location"
        className="h-10 sm:max-w-[180px]"
        aria-label="Location"
      />
      <label className="flex h-10 select-none items-center gap-2 rounded-md border border-input px-3 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="remote"
          value="1"
          defaultChecked={Boolean(filters.remote)}
          className="size-4 accent-secondary"
        />
        Remote only
      </label>
      <Button type="submit" size="lg" className="h-10">
        Search
      </Button>
    </form>
  );
}
