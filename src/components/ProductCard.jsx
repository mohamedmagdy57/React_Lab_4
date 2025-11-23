import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.thumbnail}
        className="card-img-top p-3"
        alt={product.title}
        style={{ height: 180, objectFit: "contain" }}
      />

      <div className="card-body d-flex flex-column">
        <h5>{product.title}</h5>
        <p className="text-muted">{product.category}</p>

        <div className="d-flex justify-content-between align-items-center mt-auto">
          <strong>${product.price}</strong>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="btn btn-primary btn-sm"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
