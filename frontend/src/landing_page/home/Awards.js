import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row flex-column flex-md-row">
        <div className="col-12 col-md-6 p-3 p-md-5 text-center text-md-start">
          <img src="media/largestBroker.svg" className="img-fluid" />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5 mt-3 mt-md-5">
          <h1 className="fs-3 fs-md-1">Largest stock broker in India</h1>
          <p className="mb-4">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul className="ps-3">
                <li><p>Futures and Options</p></li>
                <li><p>Commodity derivatives</p></li>
                <li><p>Currency derivatives</p></li>
              </ul>
            </div>
            <div className="col-6">
              <ul className="ps-3">
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li><p>Bonds and Govt. Securities</p></li>
              </ul>
            </div>
          </div>
          <img
            src="media/pressLogos.png"
            className="img-fluid mt-4"
            style={{ maxWidth: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
