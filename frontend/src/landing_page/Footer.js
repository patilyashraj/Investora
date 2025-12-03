import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5 gy-4">
          <div className="col-12 col-md-3 text-center text-md-start">
            <img
              src="media/logo.svg"
              className="img-fluid mb-3"
              style={{ maxWidth: "50%" }}
              alt="Logo"
            />
            <p>
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>

          <div className="col-6 col-md-3 text-center text-md-start">
            <p className="fw-bold">Company</p>
            <a href="#" className="d-block text-decoration-none">About</a>
            <a href="#" className="d-block text-decoration-none">Products</a>
            <a href="#" className="d-block text-decoration-none">Pricing</a>
            <a href="#" className="d-block text-decoration-none">Referral programme</a>
            <a href="#" className="d-block text-decoration-none">Careers</a>
            <a href="#" className="d-block text-decoration-none">Zerodha.tech</a>
            <a href="#" className="d-block text-decoration-none">Press & media</a>
            <a href="#" className="d-block text-decoration-none">Zerodha cares (CSR)</a>
          </div>

          <div className="col-6 col-md-3 text-center text-md-start">
            <p className="fw-bold">Support</p>
            <a href="#" className="d-block text-decoration-none">Contact</a>
            <a href="#" className="d-block text-decoration-none">Support portal</a>
            <a href="#" className="d-block text-decoration-none">Z-Connect blog</a>
            <a href="#" className="d-block text-decoration-none">List of charges</a>
            <a href="#" className="d-block text-decoration-none">Downloads & resources</a>
          </div>

          <div className="col-12 col-md-3 text-center text-md-start">
            <p className="fw-bold">Account</p>
            <a href="#" className="d-block text-decoration-none">Open an account</a>
            <a href="#" className="d-block text-decoration-none">Fund transfer</a>
            <a href="#" className="d-block text-decoration-none">60 day challenge</a>
          </div>
        </div>

        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633. Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Reg: IN-DP-100-2015. Commodity trading through Zerodha
            Commodities Pvt. Ltd., MCX: 46025 – SEBI Reg: INZ000038238. Address: 
            Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence 
            Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
          </p>
          <p>
            SEBI SCORES complaints: Register on the portal. Mandatory: Name, PAN,
            Address, Mobile No, Email ID. Benefits: Effective communication, speedy redressal.
          </p>
          <p>
            Investments in securities market are subject to market risks. Read all 
            related documents carefully before investing.
          </p>
          <p>
            Prevent unauthorised transactions in your account. Update your mobile 
            number/email ID with your stock broker. Receive transaction info directly 
            from the exchange. KYC is one-time — once done, no need to repeat with other 
            SEBI intermediaries.
          </p>
          <p>
            IPO Note: Do not issue cheques. Mention account no. and authorize your bank.
            No tips or third-party trading services offered by us. If someone claims to
            represent Zerodha and offers such services, report it immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
