import { useSelector } from "react-redux";
import CartItem from "../cartItem";
import styles from "./styles.module.css";

function Cart() {
  const cart = useSelector((state) => state.cart);
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Cart</h2>
      {cart.length === 0 ? (
        <p className={styles.empty}>Your cart is empty</p>
      ) : (
        <>
          <div className={styles.items}>
            {cart.map((item) => {
              return <CartItem key={item.id} item={item} />;
            })}
          </div>

          <p className={styles.total}>
            Total:<strong>${totalPrice.toFixed(2)}</strong>
          </p>
        </>
      )}
    </section>
  );
}

export default Cart;
