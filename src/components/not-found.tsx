import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="mx-auto grid w-full flex-1 place-items-center border-x border-x-line px-4 py-20 md:max-w-3xl">
      <section className="flex flex-col items-center gap-6 text-center">
        <h1 className="font-mono text-8xl font-medium">404</h1>
        <div className="flex max-w-md flex-col items-center gap-2">
          <p className="text-lg font-medium">Page not found</p>
          <p className="text-sm text-muted-foreground">
            There is nothing at this address. The link may have been typed
            incorrectly, or the page may have been removed.
          </p>
        </div>
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <Link href="/">
              Go to Home
              <ArrowRightIcon />
            </Link>
          }
        />
      </section>
    </div>
  );
}
