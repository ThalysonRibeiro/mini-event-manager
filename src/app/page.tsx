import { Button } from "@/components/ui/button";
import { Link2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="container mx-auto p-6 h-screen">
      <section className="flex flex-col items-center justify-center w-full h-full gap-10">
        <h1 className="text-5xl font-bold">Buy ticket event</h1>
        <Button className="h-15 w-50 cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          <Link
            href={"/events"}
            className="flex items-center justify-center text-2xl font-semibold"
          >
            Buy Tickets <Link2 className="ml-2 inline-block0 size-8" />
          </Link>
        </Button>
      </section>
    </main>
  );
}
//paused 13:37
//return 14:25
