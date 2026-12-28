import { zones } from "../data/mockData";
import { CategoryCard } from "../components/CategoryCard";

export function CategorySection() {
  return (
    <section className="section">
      <h2>O'yin zonalari va tariflar</h2>
      <div className="grid">
        {zones.map((zone) => (
          <CategoryCard
            key={zone.id}
            name={zone.name}
            specs={zone.specs}
            price={zone.price}
          />
        ))}
      </div>
    </section>
  );
}
