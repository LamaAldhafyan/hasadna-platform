import BenefitCard from "../components/BenefitCard";

function BenefitsSection(){
  const benefits = [
  {
    icon: "🌱",
    title: "منتجات طازجة",
    description: "تُحصد المنتجات يوميًا وتصل مباشرة من المزرعة إلى المستهلك."
  },
  {
    icon: "🤝",
    title: "دعم المزارعين",
    description: "كل عملية شراء تساهم في دعم المزارعين المحليين وتعزيز الاقتصاد المحلي."
  },
  {
    icon: "⭐",
    title: "جودة مضمونة",
    description: "نوفر منتجات مختارة بعناية لضمان الجودة والطزاجة في كل طلب."
  },
  {
    icon: "🌍",
    title: "زراعة مستدامة",
    description: "نشجع المزارعين على اتباع ممارسات زراعية تحافظ على البيئة والموارد الطبيعية."
  }
];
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