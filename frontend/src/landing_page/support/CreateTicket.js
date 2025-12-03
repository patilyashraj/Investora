import React from "react";

function CreateTicket() {
  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .row > .col-4 {
              flex: 0 0 100%;
              max-width: 100%;
            }

            .row {
              padding: 1rem !important;
            }

            .col-4 {
              padding: 1rem !important;
              margin-bottom: 1rem;
            }

            h1.fs-2 {
              font-size: 1.4rem;
            }
          }
        `}
      </style>

      <div className="container">
        <div className="row p-5 mt-5 mb-5">
          <h1 className="fs-2">To create a ticket, select a relevant topic</h1>

          {/* Repeat blocks below unchanged */}
          <div className="col-4 p-5 mt-2 mb-2">
            <h4>
              <i class="fa fa-plus-circle" aria-hidden="true"></i> Account Opening
            </h4>
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Online Account Opening
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Offline Account Opening
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Company, Partnership and HUF Account
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Opening
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              NRI Account Opening
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Charges at Zerodha
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Zerodha IDFC FIRST Bank 3-in-1 Account
            </a>
            <br />
            <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>
              Getting Started
            </a>
            <br />
          </div>

          {/* Repeat this div for other columns as you have — markup remains unchanged */}
          {/* ... */}
        </div>
      </div>
    </>
  );
}

export default CreateTicket;
