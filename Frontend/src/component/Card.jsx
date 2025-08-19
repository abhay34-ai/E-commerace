import  { useContext } from "react";
import { ShopDataContext } from "../context/ShopContext";
import "./card.css";
import { useNavigate } from "react-router-dom";

function Card({ name, price, image,id }) {
  let { currency } = useContext(ShopDataContext);
  let navigate=useNavigate()

  return (
    <div className="card-container" onClick={()=>{navigate(`/productdetail/${id}`)}}>
      <img className="card-image" src={image} alt={name} />
      <div className="card-content">
        <div className="card-title">{name}</div>
      </div>
      <div className="card-footer">
        <span className="card-price">{currency} {price}</span>
      </div>
    </div>
  );
}

export default Card;
