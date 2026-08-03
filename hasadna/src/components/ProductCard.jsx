function ProductCard({
  title,
  farm,
  price,
  cartCount,
  setCartCount,
}) {    return(
    
      <div className="card h-100 shadow-sm">

{/* <img
  src={productImage}
  alt=" {title}"
  className="card-img-top"
/> */}
<div
  className="bg-light d-flex align-items-center justify-content-center"
  style={{ height: "180px" }}
>
  🌾
</div>

        <div className="card-body text-center">

          <h5> {title}</h5>
          <p className="text-muted"> {farm}</p>
<p className="fw-bold text-success fs-5">{price}</p>
         <button
  className="btn btn-success btn-sm"
  onClick={() => setCartCount((prevCount) => prevCount + 1)}
>
  أضف للسلة
</button>

        </div>
  </div>
    );
}
export default ProductCard;