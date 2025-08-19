import  { useEffect, useState, useContext } from "react";
import Title from "./Title";
import { ShopDataContext } from "../context/ShopContext";
import Card from "./Card";
import "./BestSeller.css"; // CSS file

function BestSeller() {
  let { products } = useContext(ShopDataContext);
  let [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    let filterProduct = products.filter((item) => item.bestseller);
    setBestSeller(filterProduct.slice(0, 4));
  }, [products]);

  return (
    <div className="best-seller-container">
 

      <div className="title-section">
        <Title text1={"BEST"} text2={"SELLER"} />
        <p className="subtitle">New Best Seller Dropping This Season</p>
      </div>

      <div className="cards-flex">
        {bestSeller.map((item, index) => (
          <Card
            key={index}
            name={item.name}
            id={item._id}
            price={item.price}
            image={item.image1}
            
          />
        ))}
      </div>
    </div>
  );
}

export default BestSeller;
