import React from "react";

function TreatmentPricing({ title, subtitle, treatments }) {
  return (
    <section className="treatment-pricing py-5 bg-light">
      <div className="container">

        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">

            {/* Section heading */}
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-3">
                {title}
              </h2>

              {subtitle && (
                <p className="lead text-muted mb-0">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Pricing card */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

              <div className="card-body p-0">
                <ul className="list-group list-group-flush">

                  {treatments.map((treatment) => (
                    <li
                      key={treatment.name}
                      className="list-group-item d-flex justify-content-between align-items-center gap-3 px-4 py-4"
                    >

                      <div>
                        <h5 className="fw-semibold mb-0">
                          {treatment.name}
                        </h5>

                        {treatment.description && (
                          <small className="text-muted">
                            {treatment.description}
                          </small>
                        )}
                      </div>

                      <div className="text-end flex-shrink-0">
                        <span
                          className="fs-4 fw-bold"
                          style={{
                            color: "#198754",
                          }}
                        >
                          ${treatment.price}
                        </span>

                        {treatment.frequency && (
                          <span className="text-muted ms-1">
                            /{treatment.frequency}
                          </span>
                        )}
                      </div>

                    </li>
                  ))}

                </ul>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default TreatmentPricing;