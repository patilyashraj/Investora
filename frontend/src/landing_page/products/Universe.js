import React from "react";

function Universe() {
  const platforms = [
    {
      img: "media/smallcaseLogo.png",
      alt: "Smallcase Logo",
      text: "Thematic investment platform",
    },
    {
      img: "media/streakLogo.png",
      alt: "Streak Logo",
      text: "Algo & strategy-based trading",
    },
    {
      img: "media/sensibullLogo.svg",
      alt: "Sensibull Logo",
      text: "Options trading simplified",
    },
    {
      img: "media/pricing0.svg",
      alt: "Tickertape Logo",
      text: "Smart market analytics & insights",
    },
    {
      img: "media/dittoLogo.png",
      alt: "Ditto Logo",
      text: "Insurance simplified for traders",
    },
    {
      img: "media/pricingMF.svg",
      alt: "MF Platform Logo",
      text: "Invest in mutual funds, commission-free",
    },
  ];

  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row mt-4">
        {platforms.map((item, index) => (
          <div className="col-12 col-sm-6 col-md-4 p-3 text-center" key={index}>
            <img
              src={item.img}
              alt={item.alt}
              className="img-fluid mb-2"
              style={{ maxHeight: "70px" }}
            />
            <p className="text-muted small">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-4 mb-5">
        <button className="btn btn-primary fs-5 px-4 py-2">Signup Now</button>
      </div>
    </div>
  );
}

export default Universe;
