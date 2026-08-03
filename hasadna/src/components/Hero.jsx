function Hero(){
    return(
  <section className="hero-section bg-success text-white py-5 min-vh-100 d-flex align-items-center">
    <div className="container">
  <div className="row align-items-center">
<div className="col-lg-6 text-center text-lg-start">
       <h1 className="display-3 fw-bold"> ادعم المزارعين المحليين واشترِ منتجات طازجة مباشرة من المصدر</h1>

<p className="mt-4">
    منصة رقمية تربط المزارعين المحليين بالمستهلكين، لتوفير منتجات طازجة بجودة عالية ودعم الاقتصاد المحلي.    </p>

    <div className="mt-4">

      <a href="#" className="btn btn-light btn-lg me-3">
         تسوق الآن
      </a>

      <a href="#"  className= "btn btn-outline-light btn-lg">
         انضم كمزارع
      </a>
</div>
    </div>
    <div className="col-lg-6">
{/* <img src={heroImage} 
 alt="مزارع يعرض منتجاته"
  className="img-fluid"/> */}
</div>
  </div>
  </div>

</section>
    );
    
}
export default Hero;