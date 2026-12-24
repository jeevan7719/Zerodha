import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-12" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="#track-tickets">Track Tickets</a>
      </div>
      <div className="row p-5 md:p-12 mx-0">
        <div className="col-12 md:col-6 p-5">
          <h1 className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input placeholder="Eg. how do I activate F&O" />
          <br />
          <a href="#track-account-opening" className="me-5 d-inline-block mt-2">
            Track account opening
          </a>
          <a href="#track-segment-activation" className="me-5 d-inline-block mt-2">
            Track segment activation
          </a>
          <a href="#intraday-margins" className="me-5 d-inline-block mt-2">
            Intraday margins
          </a>
          <a href="#kite-user-manual" className="d-inline-block mt-2">
            Kite user manual
          </a>
        </div>
        <div className="col-12 md:col-6 p-5">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <a href="#takeovers-delisting">
                Current Takeovers and Delisting - January 2024
              </a>
            </li>
            <li>
              <a href="#intraday-leverages">
                Latest Intraday leverages - MIS &amp; CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
