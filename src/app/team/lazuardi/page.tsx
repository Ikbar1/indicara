import type { Metadata } from "next";
import Portfolio from "./Portfolio";

export const metadata: Metadata = {
  title: "Lazuardi Dimas Prasetyo | Indicara",
  description:
    "Desain grafis, editorial, dan media sosial oleh Lazuardi Dimas Prasetyo. Jelajahi karya untuk Hoops Coffee, RS UMMI, Manifest, dan lainnya.",
};

export default function LazuardiPage() {
  return <Portfolio />;
}
