import Badge from "./Badge";
import './productcard.css';

export default function ProductCard({ title, price, detail, img }) {
  return (
    <div className="product-card">
      <div className="product-card__body">
        <h3 className="product-card__title">{title}</h3>
        <p>{detail}</p>
        <h4 className="product-card__price">$ {price}</h4>
      </div>
      <img className="product-card__image" src={img} alt={title} />
    </div>
  );
}