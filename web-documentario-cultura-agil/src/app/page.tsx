import { content } from "@/data/content";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ChapterSection } from "@/components/ChapterSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [, ...rest] = content.chapters; // capítulo 1 = Hero
  return (
    <main>
      <Navigation />
      <Hero />
      {rest.map((chapter) => (
        <ChapterSection key={chapter.id} chapter={chapter} />
      ))}
      <Footer />
    </main>
  );
}
