import React from 'react';
import Title from '../component/Title';
import './styles/PlaceOrder.css'
import { useState,useContext } from 'react';
import CartTotal from '../component/CartTotal';
import razorpay from '../assets/RaZorPay.jpg'
import { ShopDataContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
function PlaceOrder() {
     let serverUrl = "http://localhost:5000"
    let[method,setMethod]=useState("cod")
    
    let navigate = useNavigate()
    const { 
    products,
    delivery_fee,
    setCartItem,
    getCartAmount,
    cartItem} = useContext(ShopDataContext)
 
    let [loading ,setLoading] = useState(false)


    let [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  street: '',
  city: '',
  state: '',
  pinCode: '',
  country: '',
  phone: ''
});



const onChangeHandler = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};




const onSubmitHandler = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    let orderItems = [];

    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          const itemInfo = structuredClone(
            products.find((product) => product._id === items)
          );
          if (itemInfo) {
            itemInfo.size = item;
            itemInfo.quantity = cartItem[items][item];
            orderItems.push(itemInfo);
          }
        }
      }
    }

    let orderData = {
      address: formData,
      items: orderItems,
      amount: getCartAmount() + delivery_fee,
    };

    console.log("Order data to be sent:", orderData); // 👈 this logs your full order payload

    switch (method) {
      case "cod":
        const result = await axios.post(
          `${serverUrl}/api/order/placeorder`,
          orderData,
          { withCredentials: true }
        );
        console.log("Server response:", result.data);

        if (result.data) {
          setCartItem({});
          navigate("/order");
        } else {
          console.log(result.data.message);
        }

        break;

      default:
        console.log("Unknown payment method");
    }
  } catch (error) {
    console.error("Error placing order:", error);
  } finally {
    setLoading(false);
  }
};





 return (
    <div>
    <div className="placeorder-container">
      {/* Left side - Form */}
      <div className="placeorder-left">
        <h1>Place Order</h1>
       <form onSubmit={onSubmitHandler}  className="placeorder-form">
  <div>
    <Title text1={"DELIVERY"} text2={"INFORMATION"} />
  </div>

  <div className="form-row">
    <input
      type="text"
      placeholder="First Name"
      required
      name="firstName"
      value={formData.firstName}
      onChange={onChangeHandler}
    />
    <input
      type="text"
      placeholder="Last Name"
      required
      name="lastName"
      value={formData.lastName}
      onChange={onChangeHandler}
    />
  </div>

  <div>
    <input
      type="email"
      placeholder="Email Address"
      required
      name="email"
      value={formData.email}
      onChange={onChangeHandler}
    />
  </div>

  <div>
    <input
      type="text"
      placeholder="Street Address"
      required
      name="street"
      value={formData.street}
      onChange={onChangeHandler}
    />
  </div>

  <div className="form-row">
    <input
      type="text"
      placeholder="City"
      required
      name="city"
      value={formData.city}
      onChange={onChangeHandler}
    />
    <input
      type="text"
      placeholder="Pincode"
      required
      name="pinCode"
      value={formData.pinCode}
      onChange={onChangeHandler}
    />
  </div>

  <div className="form-row">
    <input
      type="text"
      placeholder="State"
      required
      name="state"
      value={formData.state}
      onChange={onChangeHandler}
    />
    <input
      type="text"
      placeholder="Country"
      required
      name="country"
      value={formData.country}
      onChange={onChangeHandler}
    />
  </div>

  <div>
    <input
      type="tel"
      placeholder="Phone Number"
      required
      name="phone"
      value={formData.phone}
      onChange={onChangeHandler}
    />
  </div>
   <button type="submit" disabled={loading}>
    {loading ? "Placing Order..." : "Place Order"}
  </button>

</form>
      </div>

      {/* Right side - Cart Total */}
      <div className="placeorder-right">
        <CartTotal />
       
      </div>

       


    </div>
<div>
  <Title text1={"PAYMENT"} text2={"METHOD"} />
</div>

<div className="payment-methods">
  <button
    className={`payment-option ${method === "razorpay" ? "selected" : ""}`}
    onClick={() => setMethod("razorpay")}>
    <img src={razorpay} alt="" height="50px" width="50px" />
    Razorpay
  </button>

  <button
    className={`payment-option ${method === "cod" ? "selected" : ""}`}
    onClick={() => setMethod("cod")}>
    COD
  </button>

  



</div>

<div>
    
  </div>

    </div>
  );
}

export default PlaceOrder;