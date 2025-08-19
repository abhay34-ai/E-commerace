import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { userDataContext } from './UserContext';


 export const ShopDataContext = createContext()
function ShopContext({children}) {

   let serverUrl = "http://localhost:5000";

    let [products,setProducts] = useState([])
    let [search,setSearch] = useState('')
    let [showSearch,setShowSearch] = useState(false)
    let[cartItem,setCartItem]=useState({})
    let [loading,setLoading] = useState(false)
    let {user} = useContext(userDataContext)
    
 
    let currency = '₹';
    let delivery_fee = 40;

    const getProducts = async () => {
        try {
            let result = await axios.get(serverUrl + "/api/product/list")
            console.log(result.data)
            setProducts(result.data)
        } catch (error) {
            console.log(error)
        }
        
    }

    
    
    const  addtoCart = async (itemId,size) => {
      if(!size){
        console.log("select product size")
        return;
      }
      let cartData=structuredClone(cartItem) //clone the product
      if(cartData[itemId]){
        if(cartData[itemId][size]){
          cartData[itemId][size]+=1;
        }
        else{
          cartData[itemId][size]=1;
        }
      }
      else{
        cartData[itemId]={}
        cartData[itemId][size]=1

      }
      setCartItem(cartData);
      console.log(cartData);


      if (user) {
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/cart/add`,
        { itemId, size },
        { withCredentials: true }
      );
      console.log(result.data)
      
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setLoading(false);
    }
  } else {
    console.log("User not logged in");
  }

}




const getCartCount = () => {
  let totalCount = 0;

  for (const items in cartItem) {
    for (const item in cartItem[items]) {
      try {
        if (cartItem[items][item] > 0) {
          totalCount += cartItem[items][item];
        }
      } catch (error) {
        console.error("Error reading cart item:", error);
      }
    }
  }

  return totalCount;
};


const getUserCart= async ()=>{
    try {
      let result = await axios.post(
        `${serverUrl}/api/cart/get`,
        {  },
        { withCredentials: true }
      );
      console.log(result.data)
      setCartItem(result.data)
      
    } catch (error) {
      console.error("Error getting  to cart:", error);
    } 
  } 








    const updateQuantity = async (itemId , size , quantity) => {
      let cartData = structuredClone(cartItem);
      cartData[itemId][size] = quantity
       setCartItem(cartData)
       console.log("cart update succsfulyy")

    if (user) {
      try {
        await axios.post( `${serverUrl}/api/cart/update`, { itemId, size, quantity }, { withCredentials: true })
      } catch (error) {
        console.log(error)
        
      }
    }  
    }




     const getCartAmount = () => {
     let totalAmount = 0;
     for (const items in cartItem) {
      let itemInfo = products.find((product) => product._id === items);
      for (const item in cartItem[items]) {
        try {
          if (cartItem[items][item] > 0) {
            totalAmount += itemInfo.price * cartItem[items][item];
          }
        } catch (error) {

        }
      }
    }
    return totalAmount
    
  }



  












  





    


    useEffect(()=>{
     getProducts()
    },[])

    useEffect(()=>{
     getUserCart()
    },[])



   





    const value = {
    products,
    setProducts,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,addtoCart,
    getCartCount,
    setCartItem,
    updateQuantity,
    getCartAmount,
    cartItem

  };

  return (
    <div>
    <ShopDataContext.Provider value={value}>
      {children}
      </ShopDataContext.Provider>
    </div>
  )
}

export default ShopContext
