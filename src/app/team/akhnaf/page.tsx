import type { Metadata } from "next";
import Directory from "./Directory";

export const metadata: Metadata = {
  title: "Akhnaf | Indicara",
  description:
    "Kenali Akhnaf, penerjemah bahasa Jepang di Indicara. Lihat pengalaman, keahlian, dan coba kuis kosakata Jepang–Indonesia.",
};

export default function Member() {
  return <Directory />;
}
