import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Image Section */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxHeight: "300px", objectFit: "contain" }}
          />
        </div>

        {/* Text and Buttons Section */}
        <div className="col-12 col-md-6 px-3">
          <h2 className="fs-3">{productName}</h2>
          <p className="fs-6">{productDesription}</p>

          <div className="mb-3 d-flex flex-wrap gap-2">
            <a href={tryDemo} className="btn btn-primary">
              Try Demo
            </a>
            <a href={learnMore} className="btn btn-outline-secondary">
              Learn More
            </a>
          </div>

          <div className="d-flex flex-wrap gap-3">
            <a href={googlePlay}>
              <img
                src="media/googlePlayBadge.svg"
                alt="Google Play"
                className="img-fluid"
                style={{ maxWidth: "140px" }}
              />
            </a>
            <a href={appStore}>
              <img
                src="media/appstoreBadge.svg"
                alt="App Store"
                className="img-fluid"
                style={{ maxWidth: "140px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
