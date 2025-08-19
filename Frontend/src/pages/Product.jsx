import React from "react";
import BestSeller from "../component/BestSeller";
import LatestCollection from "../component/LatestCollection";
import "./Product.css";

function Product() {
  return (
    <div className="product-page">
     
      <div className="product-section">
        <LatestCollection />
      </div>

      <div className="product-section">
        <BestSeller />
      </div>
    </div>
  );
}

export default Product;
