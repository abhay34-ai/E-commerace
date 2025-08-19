import React, { useState ,useContext } from "react";
import Title from "../component/Title";
import { ShopDataContext } from "../context/ShopContext";
import Card from "../component/Card";
import { useEffect } from "react";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import './styles/Collections.css'
function Collections() {
  let {products,search,showSearch,showFilter} = useContext(ShopDataContext);
  let [filterProduct,setFilterProduct] = useState([])
  let [category,setCaterory] = useState([])
  let [subCategory,setSubCaterory] = useState([])
  let [sortType,SetSortType] = useState("relavent")
  
  
 

   const toggleCategory = (e) =>{
        if(category.includes(e.target.value)){
            setCaterory(prev => prev.filter(item => item !== e.target.value))
        }else
         {
            setCaterory(prev => [...prev,e.target.value])
         }
    }

    const toggleSubCategory = (e) =>{
         if(subCategory.includes(e.target.value)){
            setSubCaterory(prev => prev.filter(item => item !== e.target.value))
        }else
         {
            setSubCaterory(prev => [...prev,e.target.value])
         }
    }

   const applyFilter = () => {  
    let productCopy = [...products] || products.slice();

      if (showSearch && search) {
       productCopy = productCopy.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

    if (category.length > 0) {
        productCopy = productCopy.filter(item =>
            category.includes(item.category.toLowerCase())
        );
    }
    if (subCategory.length > 0) {
        productCopy = productCopy.filter(item =>
            subCategory.includes(item.subCategory.toLowerCase())
        );
    }

    if (sortType === "low-high") {
        productCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
        productCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProduct(productCopy);
};


    useEffect(()=>{
    setFilterProduct(products)
    },[products,search])

    useEffect(() => {
    applyFilter();
}, [products, category, subCategory, sortType,search,showSearch]);





  return (
     <div className="collections-container">
      <div className={`collections-sidebar ${showFilter ? "expanded" : "collapsed"}`}>
        <p
          className="filter-title"
          onClick={() => setShowFilter((prev) => !prev)}
        >
          FILTERS
          {!showFilter && <FaChevronRight className="filter-icon" />}
          {showFilter && <FaChevronDown className="filter-icon" />}
        </p>

        {/* Categories */}
        <div className={`filter-box ${showFilter ? "" : "hidden-mobile"}`}>
          <p className="filter-heading">CATEGORIES</p>
          <div className="filter-options">
            <label><input type="checkbox" value="men" onChange={toggleCategory} /> Men</label>
            <label><input type="checkbox" value="women" onChange={toggleCategory} /> Women</label>
            <label><input type="checkbox" value="kids" onChange={toggleCategory} /> Kids</label>
          </div>
        </div>

        {/* Sub-Categories */}
        <div className={`filter-box ${showFilter ? "" : "hidden-mobile"}`}>
          <p className="filter-heading">SUB-CATEGORIES</p>
          <div className="filter-options">
            <label><input type="checkbox" value="topwear" onChange={toggleSubCategory} /> TopWear</label>
            <label><input type="checkbox" value="bottomwear" onChange={toggleSubCategory} /> BottomWear</label>
            <label><input type="checkbox" value="winterwear" onChange={toggleSubCategory} /> WinterWear</label>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="collections-main">
        <div className="collections-header">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          <select className="sort-dropdown" onChange={(e) => SetSortType(e.target.value)}>
            <option value="relavent">Sort By: Relevant</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>

        <div className="collections-grid">
          {filterProduct.map((item, index) => (
            <Card
              key={item.id || index}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Collections;
