import CategoryCard from "../components/CategoryCard";
function CategorySection() {
  const categories = [
  {
    title: "خضروات",
    count: "20 منتج",
    icon: "🥬",
  },
  {
    title: "فواكه",
    count: "15 منتج",
    icon: "🍎",
  },
  {
    title: "عسل",
    count: "8 منتجات",
    icon: "🍯",
  },
  {
    title: "حبوب",
    count: "19 منتج",
    icon: "🌾",
  },
];
  return (
    <>
    <section className="py-5">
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
