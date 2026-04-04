import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-medium text-[#b8860b]">404</p>
      <h1 className="mt-2 font-serif text-3xl text-neutral-950">Page not found</h1>
      <p className="mt-3 text-neutral-600">
        The page you are looking for does not exist or has moved.
      </p>
      <Button className="mt-8" asChild variant="gold">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  );
}
