import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container p-12 mb-12">
      <div className="row text-center">
        <img
          className="img-fluid mb-12"
          src="/media/images/homeHero.png"
          alt="Zerodha investment platform"
        />
        <h1 className="mt-12">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <Link
          to="/signup"
          style={{
            minWidth: "180px",
            width: "auto",
            margin: "0 auto",
            textDecoration: "none",
          }}
          className="btn-solid btn-styled theme-primary px-4 py-2 fs-5 mb-12"
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Hero;
