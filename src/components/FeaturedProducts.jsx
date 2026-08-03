import ProductCard from "./ProductCard";
import { products } from "../data/products";
function FeaturedProducts({ cartCount, setCartCount }) {
   
    return(
<section className="py-5">
  <div className="container">
         <div className="text-center mb-5">

  <h2 className="fw-bold">
    منتجات طازجة من المزرعة
  </h2>

  <p className="text-muted">
    منتجات مختارة بعناية من مزارعينا المحليين، تُحصد طازجة وتصل إليك مباشرة.
  </p>

</div>
          

  <div className="row g-4">
    {
      products.map((product,index) =>(
            <div className="col-md-6 col-lg-3" key={index}>
<ProductCard
title ={product.title}
farm ={product.farm}
price= {product.price}
 cartCount={cartCount}
  setCartCount={setCartCount}
/>
</div>
      ))
    }
</div>

</div> 
 </section>
    );
}

export default FeaturedProducts;