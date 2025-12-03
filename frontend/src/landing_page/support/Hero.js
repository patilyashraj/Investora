import React from "react";

function Hero() {
  return (
    <>
      <style>
        {`
          #supportHero {
            background-color: #007bff; /* Full blue background */
            color: white;
            padding-bottom: 2rem;
          }

          #supportWrapper {
            text-align: center;
            padding: 2rem 1rem;
          }

          #supportWrapper a {
            color: white;
            text-decoration: underline;
            font-weight: 500;
          }

          #supportHero a {
            color: white;
            text-decoration: underline;
            display: block;
            margin-top: 0.5rem;
            font-weight: 400;
          }

          input {
            width: 100%;
            padding: 0.5rem;
            margin: 1rem 0;
            font-size: 1rem;
            border: none;
            border-radius: 4px;
            box-sizing: border-box;
          }

          ol li a {
            color: white;
            text-decoration: underline;
          }

          @media (max-width: 768px) {
            .row {
              flex-direction: column !important;
              padding: 1rem !important;
              margin: 0 !important;
            }

            .col-6 {
              width: 100% !important;
              padding: 1rem !important;
            }

            #supportHero h1,
            #supportHero h4 {
              font-size: 1.25rem;
            }

            ol {
              padding-left: 1.2rem;
            }
          }
        `}
      </style>

      <section className="container-fluid" id="supportHero">
        <div id="supportWrapper">
          <h4>Support Portal</h4>
          <a href="#">Track Tickets</a>
        </div>
        <div className="row px-5 mx-3">
          <div className="col-6 p-3">
            <h1 className="fs-3">
              Search for an answer or browse help topics to create a ticket
            </h1>
            <input placeholder="Eg. how do I activate F&O" />
            <a href="#">Track account opening</a>
            <a href="#">Track segment activation</a>
            <a href="#">Intraday margins</a>
            <a href="#">Kite user manual</a>
          </div>
          <div className="col-6 p-3">
            <h1 className="fs-3">Featured</h1>
            <ol>
              <li>
                <a href="#">Current Takeovers and Delisting - January 2024</a>
              </li>
              <li>
                <a href="#">Latest Intraday leverages - MIS & CO</a>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
