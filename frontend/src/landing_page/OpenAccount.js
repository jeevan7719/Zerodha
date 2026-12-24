import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container p-12 mb-12">
      <div className="row text-center">
        <h1 className="mt-12">Open a Zerodha account</h1>
        <p>
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&amp;O trades.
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
          Sign up Now
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;
