function CategoryCard({title , count ,icon }) {
  return (
    <div className="card" >
     <div className="card-body text-center">

  <h1>{icon}</h1>

  <h5 className="card-title">{title}</h5>

  <p className="text-muted">{count}</p>

  <a href="#" className="btn btn-success btn-sm rounded-pill">
    استعرض
  </a>

</div>
    </div>
  );
}

export default CategoryCard;