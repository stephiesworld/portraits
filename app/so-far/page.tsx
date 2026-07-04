import type { Metadata } from "next";
import { SoFar } from "@/components/life/SoFar";

export const metadata: Metadata = {
  title: "So Far — one human life, in numbers",
  description:
    "Enter your birthday and watch the quietly staggering arithmetic of having been alive this long: heartbeats, breaths, full moons, and the distance you've traveled sitting still.",
};

export default function SoFarPage() {
  return <SoFar />;
}
