import React, { useContext, useEffect, useState } from 'react';
import Title from '../component/Title';
import { RiDeleteBin6Line } from "react-icons/ri";
import { ShopDataContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import './styles/Cart.css';
import CartTotal from '../component/CartTotal';

function Cart() {
  const { products, currency, cartItem, updateQuantity } = useContext(ShopDataContext);
  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const tempData = [];
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItem[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItem]);

  return (
    <div className="cart-container">
      <Title title1="Your" title2="Cart" />

      {cartData.length === 0 ? (
        <p className="no-products">No products found</p>
      ) : (
        <div className="cart-layout">
          {/* LEFT SIDE - PRODUCTS */}
          <div className="cart-products">
            {cartData.map((item, index) => {
              const productData = products.find((product) => product._id === item._id);
              if (!productData) return null;

              return (
                <div key={index} className="cart-item">
                  <img className="cart-item-image" src={productData.image1} alt={productData.name} />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{productData.name}</p>
                    <div className="cart-item-price-size">
                      <p className="cart-item-price">{currency} {productData.price}</p>
                      <p className="cart-item-size">{item.size}</p>
                    </div>
                  </div>

                  <input
                    type="number"
                    min={1}
                    defaultValue={item.quantity}
                    className="cart-item-quantity"
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      if (value > 0) {
                        updateQuantity(item._id, item.size, value);
                      }
                    }}
                  />

                  <RiDeleteBin6Line
                    className="cart-item-delete"
                    onClick={() => updateQuantity(item._id, item.size, 0)}
                  />
                </div>
              );
            })}
          </div>

          {/* RIGHT SIDE - TOTAL + BUTTON */}
          <div className="cart-summary">
            <CartTotal />
            <button
              className="place-order-btn"
              onClick={() => navigate("/placeorder")}
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
