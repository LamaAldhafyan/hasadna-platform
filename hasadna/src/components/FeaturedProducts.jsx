import ProductCard from "./ProductCard";

function FeaturedProducts({ cartCount, setCartCount }) {
    const products = [
  {
    title: "طماطم عضوية",
    farm: "مزرعة الأمل",
    price: "15 ر.س",
  },
  {
    title: "برتقال طازج",
    farm: "مزرعة الواحة",
    price: "18 ر.س",
  },
  {
    title: "عسل سدر طبيعي",
    farm: "مناحل المدينة",
    price: "65 ر.س",
  },
  {
    title: "تمر عجوة",
    farm: "مزرعة النخيل",
    price: "35 ر.س",
  },
];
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