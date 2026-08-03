import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ cartCount, setCartCount }) {
  return (
    <section className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">جميع المنتجات</h2>
          <p className="text-muted">
            تصفح جميع المنتجات الزراعية المتوفرة.
          </p>
        </div>

        <div className="row g-4">
          {products.map((product, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <ProductCard
                title={product.title}
                farm={product.farm}
                price={product.price}
                cartCount={cartCount}
                setCartCount={setCartCount}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;