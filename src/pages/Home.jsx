import { PopularSection } from "../sections/PopularSection";
import { CategorySection } from "../sections/CategorySection";

export function Home() {
  return (
    <main className="container">
      <header className="header">
        <h1>CyberArena Gaming Club</h1>
        <p>Eng kuchli kompyuterlar va qulay muhit</p>
      </header>
      <PopularSection />
      <CategorySection />
    </main>
  );
}
