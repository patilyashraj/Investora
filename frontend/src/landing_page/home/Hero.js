import React from "react";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center justify-content-center">
        <div className="col-12">
          <img
            src="media/homeHero.png"
            alt="Hero Image"
            className="img-fluid mb-4"
          />
        </div>
        <div className="col-12">
          <h1 className="mt-3 fs-3 fs-md-1">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds, and
            more
          </p>
        </div>
        <div className="col-12">
          <button
            className="btn btn-primary fs-5 px-4 py-2"
          >
            Signup Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
