import React from "react";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-12">
      <div className="row align-items-center">
        <div className="col-12 md:col-6 p-5 md:p-12 mt-5 md:mt-12">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={learnMore || "#learn-more"}>Learn More</a>
          </div>
        </div>
        <div className="col-12 md:col-6">
          <img src={imageURL} className="img-fluid" alt={productName} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
