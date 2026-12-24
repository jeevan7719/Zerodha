import React from "react";

function Education() {
  return (
    <div className="container mt-12">
      <div className="row align-items-center">
        <div className="col-12 md:col-6 mb-7 md:mb-0">
          <img
            src="/media/images/education.svg"
            className="img-fluid"
            style={{ width: "70%" }}
            alt="Varsity market education"
          />
        </div>
        <div className="col-12 md:col-6">
          <h1 className="mb-5 fs-2">Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="#varsity" style={{ textDecoration: "none" }}>
            Varsity <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          <p className="mt-12">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="#trading-qna" style={{ textDecoration: "none" }}>
            TradingQ&amp;A{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
