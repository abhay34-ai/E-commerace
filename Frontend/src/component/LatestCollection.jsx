import React, { useEffect, useState, useContext } from "react";
import Title from "./Title";
import { ShopDataContext } from "../context/ShopContext";
import Card from "./Card";
import "./LatestCollection.css"; // import the CSS file

function LatestCollection() {
  let { products } = useContext(ShopDataContext);
  const [latestProduct, setLatestProduct] = useState([]);

  useEffect(() => {
    setLatestProduct(products.slice(0, 8));
  }, [products]);

  return (
    <div className="latest-collection-container">
      

      <div className="title-section">
        <Title text1={"LATEST"} text2={"COLLECTIONS"} />
        <p className="subtitle">New Collection Dropping This Season</p>
      </div>

      <div className="cards-grid">
        {latestProduct.map((item, index) => (
          <Card
            key={item.id || index}
            name={item.name}
            price={item.price}
            image={item.image1}
            id={item._id}
          />
        ))}
      </div>
    </div>
  );
}

export default LatestCollection;
