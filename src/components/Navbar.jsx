import { Link } from "react-router-dom";
function Navbar({cartCount }) {
  return (
    

    
<nav className="navbar navbar-expand-lg bg-white shadow-sm custom-navbar">
  <div className="container px-3">

   <Link className="navbar-brand fw-bold fs-3 text-success" to="/">
  🌿 <span className="text-dark">حصادنا</span>
</Link>

    <button
  className="navbar-toggler"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#nav"
  aria-controls="nav"
  aria-expanded="false"
  aria-label="Toggle navigation"
>
  <span className="navbar-toggler-icon"></span>
</button>

    <div className="collapse navbar-collapse" id="nav">

      <ul className="navbar-nav ms-auto align-items-center gap-3" >
        <li className="nav-item">
<Link className="nav-link fw-semibold" to="/">
  الرئيسية
</Link>        </li>

         <li className="nav-item">
<a className="nav-link" href="/#categories">
  التصنيفات
</a>      </li>

        <li className="nav-item">
<Link className="nav-link fw-semibold" to="/products">
  المنتجات
</Link>
        </li>


         <li className="nav-item">
          <a className="nav-link fw-semibold" href="/#contact">
 تواصل معنا</a>
        </li>
        

        <li className="nav-item">
<Link className="nav-link fw-semibold" to="/cart">
  🛒 ({cartCount})
</Link>
        </li>

      </ul>
<Link
  to="/login"
  className="btn btn-success rounded-pill px-4 ms-lg-3"
>
  تسجيل الدخول
</Link>
    </div>

  </div>
</nav>

  );
}

export default Navbar;