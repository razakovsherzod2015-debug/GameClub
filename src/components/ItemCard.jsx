export function ItemCard({ title, genre, price, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <span className="badge">{genre}</span>
        <h3>{title}</h3>
        <p className="price">{price} so'm / soat</p>
      </div>
    </div>
  );
}
