import BenefitCard from "../components/BenefitCard";
import { benefits } from "../data/benefits";
function BenefitsSection(){
  
    return(
       <section className="py-5">
  <div className="container">
           <div className="text-center mb-5">
  <h2 className="fw-bold">لماذا حصادنا؟</h2>

  <p className="text-muted">
    منصة تجمع بين المزارعين المحليين والعملاء لتوفير منتجات طازجة ودعم الاقتصاد المحلي.
  </p>
</div>


             <div className="row g-4">
{
  benefits.map((benefit,index) => (
    <div className="col-md-6 col-lg-3" key={index}>
      <BenefitCard
      icon = {benefit.icon}
      title ={benefit.title}
      description={ benefit.description}
      />
</div>
  ))
}
</div>
  </div>





</section>    );
}
export default BenefitsSection;