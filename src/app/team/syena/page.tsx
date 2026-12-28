import type { Metadata } from "next";
import Garden from "./Garden";
export const metadata: Metadata = {
  title: "Syena | Pendidikan Bahasa Inggris & Storytelling | Indicara",
  description:
    "Kenali pengalaman Syena merancang permainan kosakata, mengajar bahasa Inggris, dan menyusun materi literasi untuk anak hingga remaja.",
};

export default function SyenaPage() {
  return <Garden />;
}
