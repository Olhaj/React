import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/actions";
import styles from "./styles.module.css";

function ProductList() {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products);

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Products</h2>

      <div className={styles.list}>
        {products.map((product) => {
          return (
            <article className={styles.product} key={product.id}>
              <img
                className={styles.image}
                src={product.image}
                alt={product.name}
              />
              <span className={styles.name}>{product.name}</span>
              <span className={styles.price}>${product.price.toFixed(2)}</span>
              <button
                className={styles.add_btn}
                type="button"
                onClick={() => dispatch(addToCart(product))}
              >
                Add to card
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProductList;
