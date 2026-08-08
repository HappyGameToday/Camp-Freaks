import Link from "next/link";
import { Tent, CloudSun, ShoppingBag, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HOW_IT_WORKS = [
  {
    icon: Tent,
    title: "Find & book a campsite",
    description:
      "Browse campsites across Malaysia with live weather, amenities, and RV-friendly filters.",
  },
  {
    icon: ShoppingBag,
    title: "Rent gear from other campers",
    description:
      "No need to buy specialized gear for one trip — rent tents, stoves, and more peer-to-peer.",
  },
  {
    icon: CloudSun,
    title: "Get a weather-smart packing list",
    description:
      "Our Smart Checklist Generator reads live forecasts for your dates and suggests what to pack.",
  },
  {
    icon: ShieldCheck,
    title: "Learn to camp safely",
    description:
      "Read the Wilderness Survival Guide and take quizzes before you head into the wild.",
  },
];

export default async function Home() {
  const featuredCampsites = await prisma.campsite.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Everything for your next trip into the wild.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Camp Freaks unifies campsite booking, gear rental, live weather,
            and wilderness survival know-how in one place — built for
            Malaysia&apos;s growing camping and RV community.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/campsites">Find a campsite</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/gear">Browse gear rentals</Link>
            </Button>
          </div>
        </div>
      </section>

      {featuredCampsites.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="mb-6 text-2xl font-bold">Featured campsites</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCampsites.map((site) => (
              <Link key={site.id} href={`/campsites/${site.id}`}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardHeader>
                    <CardTitle>{site.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {site.town}, {site.state}
                    </p>
                    <p className="mt-2 font-medium text-primary">
                      RM {(site.pricePerNightCents / 100).toFixed(2)} / night
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="bg-secondary/40 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-2xl font-bold">How it works</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <item.icon className="size-6" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
