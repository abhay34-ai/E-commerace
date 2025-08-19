import { useContext } from 'react'
import { ShopDataContext } from '../context/ShopContext'
import Title from './Title'
import './CartTotal.css'

function CartTotal() {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopDataContext)

  return (
    <div className="cart-total-container">
      <div className="cart-total-header">
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>
      <div className="cart-total-box">
        <div className="cart-total-row">
          <p>Subtotal</p>
          <p>{currency} {getCartAmount()}.00</p>
        </div>
        <hr />
        <div className="cart-total-row">
          <p>Shipping Fee</p>
          <p>{currency} {delivery_fee}</p>
        </div>
        <hr />
        <div className="cart-total-row">
          <b>Total</b>
          <b>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}</b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
