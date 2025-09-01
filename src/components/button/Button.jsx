import React from "react";
import "./Button.css"

const Button = () => {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <>
      <button label="Click Me" onClick={handleClick} className="click_button mt-4 p-1">
        افزودن به سبد خرید
      </button>
    </>
  );
};

export default Button;
