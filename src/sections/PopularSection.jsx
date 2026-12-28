import { games } from "../data/mockData";
import { ItemCard } from "../components/ItemCard";

export function PopularSection() {
  return (
    <section className="section">
      <h2>Ommabop o'yinlar</h2>
      <div className="grid">
        {games.map((game) => (
          <ItemCard
            key={game.id}
            title={game.title}
            genre={game.genre}
            price={game.price}
            image={game.image}
          />
        ))}
      </div>
    </section>
  );
}
