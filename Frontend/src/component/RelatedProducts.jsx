import React, { useContext, useEffect, useState } from 'react';
import { ShopDataContext } from '../context/ShopContext';
import Title from './Title';
import Card from './Card';
import './RelatedProduct.css'; // Import CSS file

function RelatedProduct({ category, subCategory, currentProductId }) {
  const { products } = useContext(ShopDataContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = [...products];
      productsCopy = productsCopy.filter(item => category === item.category);
      productsCopy = productsCopy.filter(item => subCategory === item.subCategory);
      productsCopy = productsCopy.filter(item => currentProductId !== item._id);
      setRelated(productsCopy.slice(0, 4));
    }
  }, [products, category, subCategory, currentProductId]);

  return (
    <div className="related-container">
      <div className="related-title">
        <Title text1={'RELATED'} text2={'PRODUCTS'} />
      </div>
      <div className="related-products">
        {related.map((item, index) => (
          <Card
            key={index}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image1}
          />
        ))}
      </div>
    </div>
  );
}

export default RelatedProduct;
