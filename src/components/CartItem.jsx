import { useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../features/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <tr>
      <td>
        <div className="d-flex align-items-center gap-3">
          <img
            src={item.thumbnail}
            width="70"
            height="70"
            style={{ objectFit: "contain" }}
          />
          <strong>{item.title}</strong>
        </div>
      </td>

      <td>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => dispatch(decreaseQty(item.id))}
          >
            -
          </button>

          <span>{item.qty}</span>

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => dispatch(increaseQty(item.id))}
          >
            +
          </button>
        </div>
      </td>

      <td>${(item.price * item.qty).toFixed(2)}</td>

      <td className="text-center">
        <button
          className="btn btn-danger btn-sm"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </td>
    </tr>
  );
}
