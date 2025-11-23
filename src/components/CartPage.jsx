import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  clearCart,
} from "../features/cartSlice";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";

export default function CartPage() {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (count === 0)
    return (
      <div className="text-center mt-5">
        <h3>Your cart is empty</h3>
        <Link className="btn btn-primary mt-3" to="/">
          Go Shopping
        </Link>
      </div>
    );

  return (
    <>
      <h2>Shopping Cart ({count})</h2>

      <div className="row mt-4">
        <div className="col-md-8">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th width="120">Qty</th>
                <th width="120">Price</th>
                <th width="80">Remove</th>
              </tr>
            </thead>

            <tbody>
              {items.map((it) => (
                <CartItem key={it.id} item={it} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4>Summary</h4>
              <hr />

              <p>Items: {count}</p>
              <h5>Total: ${total.toFixed(2)}</h5>

              <button
                className="btn btn-outline-danger w-100 mt-3"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>

              <button className="btn btn-success w-100 mt-2">
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
