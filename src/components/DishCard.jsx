function DishCard({ image, title, text, price }) {
  return (
    <article className="card">
      <img className="image-card" src={image} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{text}</p>
        {price && <span className="price">{price}</span>}
      </div>
    </article>
  );
}

export default DishCard;
