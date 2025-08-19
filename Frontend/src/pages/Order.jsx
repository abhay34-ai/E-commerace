import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Title from "../component/Title";
import { ShopDataContext } from "../context/ShopContext";
import axios from "axios";
import "./styles/Order.css";

function Order() {
  const navigate = useNavigate();
  const serverUrl = "http://localhost:5000";
  const [orderData, setOrderData] = useState([]);
  const { currency } = useContext(ShopDataContext);
  const[orderStatus,setOrderStatus]=useState("Order Placed")

  const loadOrderData = async () => {
  try {
    const result = await axios.post(
      `${serverUrl}/api/order/userorders`,
      {},
      { withCredentials: true }
    );

    if (result.data) {
      let allOrdersItem = [];
      result.data.forEach((order) => {
        order.items.forEach((item) => {
          item.status = order.status;
          item.payment = order.payment;
          item.paymentMethod = order.paymentMethod;
          item.date = order.date;

          // ✅ Only add items that are NOT delivered
          if (item.status.toLowerCase() !== "delivered") {
            allOrdersItem.push(item);
          }
        });
      });

      setOrderData(allOrdersItem.reverse());
    }
  } catch (error) {
    console.log(error);
  }
};


  useEffect(() => {
    loadOrderData();
  }, []);

return (
    <div className="order-page">
      <h1 className="order-title">Order Summary</h1>
      <p className="order-thankyou">Thank you for your purchase! 🎉</p>

      <div>
        <Title text1={"MY"} text2={"ORDER"} />
      </div>

      <div className="order-list">
        {orderData.length   > 0 ? (
          orderData.map((item, index) => (
            <div key={index} className="order-card">
              <img
                src={item.image1}
                alt={item.name}
                className="order-item-image"
              />
              <div className="order-item-details">
                <h3 className="order-item-name">{item.name}</h3>
                <p className="order-item-size">Size: {item.size}</p>
                <p className="order-item-price">
                  Price: {currency}
                  {item.price}
                </p>
                <p className="order-item-status">Status: {item.status}</p>
                <p className="order-item-payment">
                  Payment: {item.paymentMethod} ({item.payment})
                </p>
                <p className="order-item-date">
                  Ordered on: {new Date(item.date).toLocaleDateString()}
                </p>
              </div>
              <div className="order-actions">
                <button>
                  Track Order
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No orders found.</p>
        )}
      </div>

      <button
        className="continue-shopping-btn"
        onClick={() => navigate("/collection")}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default Order;