import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BookingCTA({ text = "Book Free Demo Class", className = "" }) {
  return (
    <Link href="/contact">
      <Button
        className={`bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-6 rounded-full text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-lg ${className}`}
      >
        {text}
      </Button>
    </Link>
  );
}