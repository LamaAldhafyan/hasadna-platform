function BenefitCard({ title, description, icon }) {
  return (
<div className="card h-100 shadow-sm border-0">
        <div className="card-body text-center">

        <h1>{icon}</h1>

        <h5 className="fw-bold">{title}</h5>

        <p className="text-muted">
          {description}
        </p>

      </div>
    </div>
  );
}

export default BenefitCard;