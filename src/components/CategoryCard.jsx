export function CategoryCard({ name, specs, price }) {
  return (
    <div className="zone-card">
      <h3>{name}</h3>
      <p className="specs">{specs}</p>
      <p className="price">{price}</p>
    </div>
  );
}
