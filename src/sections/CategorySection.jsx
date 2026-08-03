import CategoryCard from "../components/CategoryCard";
import {categories} from "../data/categories.js";
function CategorySection() {
  return (
    <>
    <section id="categories" className="py-5">
        <div className="container">

        <div className="text-center mb-5">
  <h2 className="fw-bold">التصنيفات</h2>

  <p className="text-muted">
    اكتشف مختلف التصنيفات الزراعية واختر ما يناسب احتياجاتك.
  </p>
</div>

  <div className="row g-4">
{
  categories.map((category,index) => (
    <div className="col-md-6 col-lg-3" key={index}>
      <CategoryCard
        title={category.title}
        count={category.count}
        icon={category.icon}
      />
    </div>
  ))
}









</div>

         
      </div>
      </section>
    </>
  );
}
export default CategorySection;
