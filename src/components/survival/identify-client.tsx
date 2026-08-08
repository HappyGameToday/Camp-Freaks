"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ExternalLink, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getWikipediaSummary, type WikipediaSummary } from "@/lib/wikipedia";

interface Prediction {
  className: string;
  probability: number;
}

function SafetyBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
      <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
      <p>
        <strong>General-purpose AI visual aid only</strong> — this model is not
        trained specifically on plants or fungi, and it can be confidently
        wrong. Never eat, touch, or otherwise act on anything based on this
        tool&apos;s result. If in doubt, don&apos;t eat it. See the{" "}
        <Link href="/survival/foraging-edible-vs-toxic-lookalikes" className="underline">
          Foraging guide
        </Link>{" "}
        for real safety guidance.
      </p>
    </div>
  );
}

export function IdentifyClient() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [predictions, setPredictions] = useState<Prediction[] | null>(null);
  const [status, setStatus] = useState<"idle" | "loading-model" | "classifying" | "done" | "error">(
    "idle"
  );
  const [wikiInfo, setWikiInfo] = useState<WikipediaSummary | null>(null);
  const [wikiLoading, setWikiLoading] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const modelRef = useRef<import("@tensorflow-models/mobilenet").MobileNet | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUrl(URL.createObjectURL(file));
    setPredictions(null);
    setWikiInfo(null);
    setStatus("idle");
  };

  const handleIdentify = async () => {
    if (!imgRef.current) return;
    try {
      if (!modelRef.current) {
        setStatus("loading-model");
        const tf = await import("@tensorflow/tfjs");
        await tf.ready();
        const mobilenetModule = await import("@tensorflow-models/mobilenet");
        modelRef.current = await mobilenetModule.load();
      }
      setStatus("classifying");
      const results = await modelRef.current.classify(imgRef.current, 3);
      setPredictions(results);
      setStatus("done");

      setWikiInfo(null);
      if (results[0]) {
        setWikiLoading(true);
        const summary = await getWikipediaSummary(results[0].className);
        setWikiLoading(false);
        setWikiInfo(summary);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">Plant / Fungus Image Helper</h1>
      <p className="mb-6 text-muted-foreground">
        Upload a photo and this on-device AI model will guess what it sees.
      </p>

      <SafetyBanner />

      <Card className="mt-6">
        <CardContent className="space-y-4 pt-6">
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed p-8 text-center text-sm text-muted-foreground hover:bg-muted/50">
            <Upload className="size-6" />
            Click to upload a photo
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>

          {imageUrl && (
            <div className="flex flex-col items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={imageUrl}
                alt="Uploaded for identification"
                crossOrigin="anonymous"
                className="max-h-72 rounded-lg border object-contain"
              />
              <Button onClick={handleIdentify} disabled={status === "loading-model" || status === "classifying"}>
                {status === "loading-model"
                  ? "Loading model..."
                  : status === "classifying"
                    ? "Identifying..."
                    : "Identify"}
              </Button>
            </div>
          )}

          {status === "error" && (
            <p className="text-sm text-destructive">
              Something went wrong loading the model. Check your internet connection and try again.
            </p>
          )}

          {predictions && (
            <div className="space-y-2 rounded-lg border bg-muted/40 p-4">
              <p className="text-sm font-medium">Top guesses:</p>
              <ul className="space-y-1">
                {predictions.map((p) => (
                  <li key={p.className} className="flex justify-between text-sm">
                    <span>{p.className}</span>
                    <span className="text-muted-foreground">
                      {(p.probability * 100).toFixed(1)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {wikiLoading && (
            <p className="text-sm text-muted-foreground">Looking up more information...</p>
          )}

          {wikiInfo && (
            <div className="flex gap-4 rounded-lg border p-4">
              {wikiInfo.thumbnailUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={wikiInfo.thumbnailUrl}
                  alt={wikiInfo.title}
                  className="h-20 w-20 shrink-0 rounded-md object-cover"
                />
              )}
              <div className="space-y-1">
                <p className="text-sm font-semibold">{wikiInfo.title}</p>
                <p className="text-sm text-muted-foreground">{wikiInfo.extract}</p>
                <a
                  href={wikiInfo.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary underline"
                >
                  Read more on Wikipedia
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-6">
        <SafetyBanner />
      </div>
    </div>
  );
}
