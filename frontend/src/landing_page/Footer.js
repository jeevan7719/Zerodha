import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-12">
        <div className="row mt-12">
          <div className="col-12 md:col-3 mb-7">
            <img
              src="/media/images/logo.svg"
              style={{ width: "50%" }}
              alt="Zerodha Logo"
            />
            <p className="mt-5">
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>
          <div className="col-12 md:col-3 mb-7">
            <p className="fw-semibold">Company</p>
            <Link to="/about">About</Link>
            <br />
            <Link to="/product">Products</Link>
            <br />
            <Link to="/pricing">Pricing</Link>
            <br />
            <a href="#referral">Referral programme</a>
            <br />
            <a href="#careers">Careers</a>
            <br />
            <a href="#zerodha-tech">Zerodha.tech</a>
            <br />
            <a href="#press">Press &amp; media</a>
            <br />
            <a href="#csr">Zerodha cares (CSR)</a>
            <br />
          </div>
          <div className="col-12 md:col-3 mb-7">
            <p className="fw-semibold">Support</p>
            <Link to="/support">Contact</Link>
            <br />
            <Link to="/support">Support portal</Link>
            <br />
            <a href="#z-connect">Z-Connect blog</a>
            <br />
            <Link to="/pricing">List of charges</Link>
            <br />
            <a href="#downloads">Downloads &amp; resources</a>
            <br />
          </div>
          <div className="col-12 md:col-3 mb-7">
            <p className="fw-semibold">Account</p>
            <Link to="/signup">Open an account</Link>
            <br />
            <a href="#fund-transfer">Fund transfer</a>
            <br />
            <a href="#challenge">60 day challenge</a>
            <br />
          </div>
        </div>
        <div className="mt-12 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE &amp; BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            &quot;Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary.&quot; Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don&apos;t give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
