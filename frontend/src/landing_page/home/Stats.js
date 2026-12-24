import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <div className="container p-5">
      <div className="row p-5 md:p-12">
        <div className="col-12 md:col-6 p-5 md:p-12">
          <h1 className="fs-2 mb-12">Trust with confidence</h1>
          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted">
            That&apos;s why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh
            crores worth of equity investments.
          </p>
          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, &quot;gamification&quot;, or annoying push
            notifications. High quality apps that you use at your pace, the way
            you like.
          </p>
          <h2 className="fs-4">The Zerodha universe</h2>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h2 className="fs-4">Do better with money</h2>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don&apos;t just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-12 md:col-6 p-5 md:p-12">
          <img
            src="/media/images/ecosystem.png"
            className="img-fluid"
            style={{ width: "90%" }}
            alt="Zerodha ecosystem"
          />
          <div className="text-center mt-5">
            <Link to="/product" className="mx-7" style={{ textDecoration: "none" }}>
              Explore our products{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
            <a href="#kite-demo" style={{ textDecoration: "none" }}>
              Try Kite demo{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
