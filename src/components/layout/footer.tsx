import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Camp Freaks</p>
        <p className="mt-1 max-w-2xl">
          A student Independent Project demo. Campsite and gear listings use
          real Malaysian locations with fictional pricing and availability —
          this is not a real booking service. Payments are simulated unless
          Stripe test keys are configured. The AI plant/fungus identification
          tool is a general-purpose visual aid only, not a substitute for
          expert guidance — never eat or handle anything based on its result.
        </p>
        <div className="mt-4 flex gap-4">
          <Link href="/about" className="underline underline-offset-2">
            About &amp; disclaimers
          </Link>
        </div>
      </div>
    </footer>
  );
}
