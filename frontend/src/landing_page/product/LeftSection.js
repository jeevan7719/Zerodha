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
    <div className="container mt-12">
      <div className="row align-items-center">
        <div className="col-12 md:col-6 mb-7 md:mb-0">
          <img src={imageURL} className="img-fluid" alt={productName} />
        </div>
        <div className="col-12 md:col-6 p-5 md:p-12 mt-5 md:mt-12">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={tryDemo || "#try-demo"}>Try Demo</a>
            <a href={learnMore || "#learn-more"} style={{ marginLeft: "50px" }}>
              Learn More
            </a>
          </div>
          <div className="mt-5">
            <a href={googlePlay || "#google-play"}>
              <img
                src="/media/images/googlePlayBadge.svg"
                alt="Get it on Google Play"
              />
            </a>
            <a href={appStore || "#app-store"}>
              <img
                src="/media/images/appstoreBadge.svg"
                alt="Download on the App Store"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div> 
  );
}

export default LeftSection;
