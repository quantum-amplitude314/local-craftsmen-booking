"use client";

import "./globals.css";
import { PhotoHero } from "@/components/photo-hero";
import { Button, buttonVariants } from "@/components/ui/button";
import { useClientErrorReport } from "@/lib/use-client-error-report";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useClientErrorReport(error);
  const { digest } = error;

  return (
    <html lang="en" data-palette="light" className="h-full antialiased">
      <head>
        <title>Something went wrong</title>
      </head>
      <body className="flex min-h-full flex-col">
        <main id="main-content" tabIndex={-1} className="dashboard-shell">
          <PhotoHero watermark="500" heading="Something went wrong.">
            <p className="body-lead text-muted-foreground">
              We monitor errors and will look into it. Try again later.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={retry}>
                Try again
              </Button>
              <a href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Back to home
              </a>
            </div>
            {digest && <p className="text-xs text-muted-foreground">Error code: {digest}</p>}
          </PhotoHero>
        </main>
      </body>
    </html>
  );
}
