import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-12">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-12 sm:col-6 md:col-4 p-5 mt-12">
          <img
            src="/media/images/smallcaseLogo.png"
            className="img-fluid"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <div className="col-12 sm:col-6 md:col-4 p-5 mt-12">
          <img
            src="/media/images/smallcaseLogo.png"
            className="img-fluid"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <div className="col-12 sm:col-6 md:col-4 p-5 mt-12">
          <img
            src="/media/images/smallcaseLogo.png"
            className="img-fluid"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <div className="col-12 sm:col-6 md:col-4 p-5 mt-12">
          <img
            src="/media/images/smallcaseLogo.png"
            className="img-fluid"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <div className="col-12 sm:col-6 md:col-4 p-5 mt-12">
          <img
            src="/media/images/smallcaseLogo.png"
            className="img-fluid"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <div className="col-12 sm:col-6 md:col-4 p-5 mt-12">
          <img
            src="/media/images/smallcaseLogo.png"
            className="img-fluid"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <Link
          to="/signup"
          className="btn-solid btn-styled theme-primary px-4 py-2 fs-5 mt-7 mb-12"
          style={{
            minWidth: "180px",
            width: "auto",
            margin: "0 auto",
            textDecoration: "none",
          }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Universe;
