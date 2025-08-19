import React, { useState,useContext,useEffect } from "react";
import "./styles/ProductDetail.css"; // External CSS file
import { useParams } from "react-router-dom";
import { ShopDataContext } from "../context/ShopContext";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import './styles/ProductDetail.css'
import Loading from "../component/Loading";
import RelatedProduct from "../component/RelatedProducts";

function ProductDetail() {
    let {productId} = useParams()
    console.log("got an product id " +productId)
    let {products,currency,addtoCart } = useContext(ShopDataContext)
    console.log(products)
    let [productData,setProductData] = useState(false)

  const [image, setImage] = useState('')
  const [image1, setImage1] = useState('')
  const [image2, setImage2] = useState('')
  const [image3, setImage3] = useState('')
  const [image4, setImage4] = useState('')
  const [loading, setLoading] = useState()
  const [size, setSize] = useState('')



   const fetchProductData = async () => {
    products.map((item) => {
        console.log(item._id)
      if (item._id === productId) {
        setProductData(item)
        console.log(productData)
        setImage1(item.image1)
        setImage2(item.image2)
        setImage3(item.image3)
        setImage4(item.image4)
        setImage(item.image1)

        return null;
      }

    })
  }

  useEffect(() => {
    fetchProductData()
  }, [productId, products])


  
  return productData ? (
  <div className="product-detail-wrapper">
    <div className="product-main-section">
      <div className="product-image-section">
        <div className="product-thumbnail-column">
          <div className="product-thumbnail" onClick={() => setImage(image1)}>
            <img src={image1} alt="" />
          </div>
          <div className="product-thumbnail" onClick={() => setImage(image2)}>
            <img src={image2} alt="" />
          </div>
          <div className="product-thumbnail" onClick={() => setImage(image3)}>
            <img src={image3} alt="" />
          </div>
          <div className="product-thumbnail" onClick={() => setImage(image4)}>
            <img src={image4} alt="" />
          </div>
        </div>
        <div className="product-main-image">
          <img src={image} alt="" />
        </div>
      </div>

      <div className="product-info-section">
        <h1 className="product-title">{productData.name.toUpperCase()}</h1>

        <div className="product-rating">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalfAlt />
          <p className="review-count">(124)</p>
        </div>

        <p className="product-price">
          {currency} {productData.price}
        </p>

        <p className="product-description">
          {productData.description} and Stylish, breathable cotton shirt with a modern slim fit.
          Easy to wash, super comfortable, and designed for effortless style.
        </p>

        <div className="product-size-section">
          <p className="size-label">Select Size</p>
          <div className="size-buttons">
            {productData.sizes.map((item, index) => (
              <button
                key={index}
                className={`size-button ${item === size ? "active" : ""}`}
                onClick={() => setSize(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            className="add-to-cart-button"
            onClick={() => addtoCart(productData._id, size)}
          >
            {loading ? <Loading /> : "Add to Cart"}
          </button>
        </div>

        <div className="divider"></div>

        <div className="product-policies">
          <p>100% Original Product.</p>
          <p>Cash on delivery is available on this product</p>
          <p>Easy return and exchange policy within 7 days</p>
        </div>
      </div>
    </div>

    <div className="product-extra-section">
      <div className="tab-buttons">
        <p>Description</p>
        <p>Reviews (124)</p>
      </div>

      <div className="product-long-description">
        <p>
          Upgrade your wardrobe with this stylish slim-fit cotton shirt, available now on OneCart.
          Crafted from breathable, high-quality fabric, it offers all-day comfort and effortless
          style. Easy to maintain and perfect for any setting, this shirt is a must-have essential
          for those who value both fashion and function.
        </p>
      </div>
    </div>
       <RelatedProduct category={productData.category} subCategory={productData.subCategory} currentProductId={productData._id}/>


  </div>
) : (
  <div className="empty"></div>
);


}

export default ProductDetail;
