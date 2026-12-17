import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-obsidian px-4 py-20 text-center text-ink-light">
      <div className="max-w-md space-y-5">
        <Image
          src="/brand/wam-logo-mark.png"
          alt="WAM Builders & Realtors"
          width={56}
          height={52}
          className="mx-auto h-12 w-auto object-contain"
        />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-3xl font-medium sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="text-sm text-ink-light/75">
          The property or page you are looking for may have been moved or is no
          longer listed.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button asChild>
            <Link href="/listings">Browse Listings</Link>
          </Button>
          <Button asChild variant="outlineDark">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
