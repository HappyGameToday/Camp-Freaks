import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GEAR_CATEGORIES } from "@/lib/validation/gear";

export default async function GearPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const category = params.category || undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;

  const listings = await prisma.gearListing.findMany({
    where: {
      isActive: true,
      ...(category ? { category } : {}),
      ...(maxPrice ? { dailyRateCents: { lte: maxPrice * 100 } } : {}),
    },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 }, lender: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Gear Rental Marketplace</h1>
      <p className="mb-8 text-muted-foreground">
        {listings.length} listing{listings.length === 1 ? "" : "s"} from campers near you
      </p>

      <form
        method="GET"
        action="/gear"
        className="mb-8 flex flex-wrap items-end gap-4 rounded-lg border bg-card p-4"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="category" className="text-xs font-medium text-muted-foreground">
            Category
          </label>
          <select
            id="category"
            name="category"
            defaultValue=""
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Any category</option>
            {GEAR_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="maxPrice" className="text-xs font-medium text-muted-foreground">
            Max rate/day (RM)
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
        <button
          type="submit"
          className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Search
        </button>
        <Link
          href="/gear"
          className="h-9 rounded-md border px-4 text-sm font-medium leading-9 hover:bg-muted"
        >
          Clear
        </Link>
      </form>

      {listings.length === 0 ? (
        <p className="text-center text-muted-foreground">No gear listings match your filters.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <Link key={l.id} href={`/gear/${l.id}`}>
              <Card className="h-full overflow-hidden pt-0 transition-shadow hover:shadow-md">
                {l.images[0] && (
                  <div
                    className="h-40 w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${l.images[0].url})` }}
                  />
                )}
                <CardHeader>
                  <CardTitle>{l.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {l.category} · from {l.lender.name}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-primary">
                    RM {(l.dailyRateCents / 100).toFixed(2)} / day
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
