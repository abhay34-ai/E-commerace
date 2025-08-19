import React from "react";
import "./NewLetterBox.css";

function NewLetterBox() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="newsletter-container">
      <p className="newsletter-heading">Subscribe now & get 20% off</p>
      <p className="newsletter-subtext">
        Subscribe now and enjoy exclusive savings, special deals, and early
        access to new collections.
      </p>

      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Your Email"
          required
          className="newsletter-input"
        />
        <button type="submit" className="newsletter-button">
          Subscribe
        </button>
      </form>
    </div>
  );
}

export default NewLetterBox;
