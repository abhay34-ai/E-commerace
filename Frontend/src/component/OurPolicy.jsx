import React from 'react';
import Title from './Title';
import { RiExchangeFundsLine } from "react-icons/ri";
import { TbRosetteDiscountCheckFilled } from "react-icons/tb";
import { BiSupport } from "react-icons/bi";
import './OurPolicy.css';

function OurPolicy() {
  return (
    <div className="policy-container">
      <div className="policy-header">
        <Title text1={"OUR"} text2={"POLICY"} />
        <p className="policy-subtitle">
          Customer-Friendly Policies – Committed to Your Satisfaction and Safety.
        </p>
      </div>

      <div className="policy-cards">
        <div className="policy-card">
          <RiExchangeFundsLine className="policy-icon" />
          <p className="policy-title">Easy Exchange Policy</p>
          <p className="policy-text">
            Exchange Made Easy – Quick, Simple, and Customer-Friendly Process.
          </p>
        </div>

        <div className="policy-card">
          <TbRosetteDiscountCheckFilled className="policy-icon" />
          <p className="policy-title">7 Days Return Policy</p>
          <p className="policy-text">
            Shop with Confidence – 7 Days Easy Return Guarantee.
          </p>
        </div>

        <div className="policy-card">
          <BiSupport className="policy-icon" />
          <p className="policy-title">Best Customer Support</p>
          <p className="policy-text">
            Trusted Customer Support – Your Satisfaction Is Our Priority.
          </p>
        </div>
      </div>
    </div>
  );
}

export default OurPolicy;
