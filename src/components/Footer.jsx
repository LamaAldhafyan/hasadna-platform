import { Link } from "react-router-dom";
function Footer() {
    return(    
<footer  id="contact" className="custom-footer shadow-sm py-5">
  <div className="container">

    <div className="row text-center">

      <div className="col-md-4">
        <h4 className="fw-bold text-success">
  🌿 حصادنا
</h4>
        <p>منصة لدعم المزارعين وتسويق المنتجات الزراعية</p>
      </div>

      <div className="col-md-4">
        <h5>روابط</h5>
        <ul className="list-unstyled">
         <li className="nav-item">
          <Link className="nav-link" to="/">
  الرئيسية
</Link>
        </li>

        <li className="nav-item">
         
<Link className="nav-link" to="/products">
  المنتجات
</Link>
        </li>

        <li className="nav-item">
       <a className="nav-link" href="/#categories">
  التصنيفات
</a>
        </li>       
     </ul>
      </div>

      <div className="col-md-4">
        <h5>تواصل</h5>
       <p>📍 المدينة المنورة، المملكة العربية السعودية</p>

<p>✉️ info@hasadna.com</p>
      </div>

    </div>
   <hr />

<p className="text-center text-muted mb-0">
  © 2026 حصادنا - جميع الحقوق محفوظة.
</p>
    

  </div>

</footer>

    );
}
export default Footer;