function Navbar({cartCount }) {
  return (
    

    
<nav className="navbar navbar-expand-lg bg-white shadow-sm custom-navbar">
  <div className="container px-3">

   <a className="navbar-brand fw-bold fs-3 text-success" href="#">
  🌿 <span className="text-dark">حصادنا</span>
</a>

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
          <a className="nav-link fw-semibold" href="#">الرئيسية</a>
        </li>

         <li className="nav-item">
          <a className="nav-link fw-semibold" href="#"> التصنيفات</a>
        </li>

        <li className="nav-item">
          <a className="nav-link  fw-semibold" href="#"> المنتجات</a>
        </li>

        <li className="nav-item">
          <a className="nav-link  fw-semibold" href="#"> عن المنصة</a>
        </li>

         <li className="nav-item">
          <a className="nav-link  fw-semibold" href="#"> تواصل معنا</a>
        </li>
        

        <li className="nav-item">
          <a className="nav-link  fw-semibold" href="#">🛒  ({cartCount})</a>
        </li>

      </ul>
<button className="btn btn-success rounded-pill px-4 ms-lg-3">تسجيل الدخول
</button>
    </div>

  </div>
</nav>

  );
}

export default Navbar;