import { useDispatch } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../../redux/actions";
import styles from "./styles.module.css";

function CartItem({ item }) {
  const dispatch = useDispatch();

  function handleQuantityChange(event) {
    const quantity = Number(event.target.value);

    if (Number.isInteger(quantity) && quantity >= 1) {
      dispatch(updateCartQuantity(item.id, quantity));
    }
  }

  return (
    <div className={styles.item}>
      <span className={styles.name}>{item.name}</span>
      {/* toFixed(2) — метод JavaScript, который округляет число и возвращает его в виде строки с двумя цифрами после точки. */}
      <span className={styles.price}>${item.price.toFixed(2)}</span>

      <input
        className={styles.quantity}
        type="number"
        value={item.quantity}
        min="1"
        step="1"
        onChange={handleQuantityChange}
        aria-label={`Quantity of ${item.name}`}
      />

      <button
        className={styles.remove_btn}
        type="button"
        onClick={() => dispatch(removeFromCart(item.id))}
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
