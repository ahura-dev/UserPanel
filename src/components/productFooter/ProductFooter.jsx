import React from "react";
import "./ProductFooter.css";
import express from "../../assets/services/express.png";
import hours from "../../assets/services/24hours.png";
import pay from "../../assets/services/pay.png";
import sevendays from "../../assets/services/sevendays.png";
import orginalwarranty from "../../assets/services/orginalwarranty.png";


function ProductFooter() {
  return (
    <>
 <div className="container">
 <div className="product_services ">
        <div className=" product-services d-flex align-items-center p-3">

          <a className="col d-flex justify-content-center align-items-center ">
            <img src={express} alt="" className="img-express" />
            <span className="font-express">امکان تحویل اکسپرس</span>
          </a>

          <a className="col d-flex justify-content-center  align-items-center ">
            <img src={hours} alt="" className="img-express" />
            <span className="font-express">24‌ساعته 7روز</span>
          </a>

          <a className="col  d-flex justify-content-center  align-items-center ">
            <img src={pay} alt="" className="img-express" />
            <span className="font-express">امکان‌پراخت‌در‌محل</span>
          </a>

          <a className="col  d-flex justify-content-center  align-items-center">
            <img src={sevendays} alt="" className="img-express" />
            <span className="font-express">7‌روز‌صمانت‌برگشت‌کالا</span>
          </a>

          <a className="col  d-flex justify-content-center  align-items-center ">
            <img src={orginalwarranty} alt="" className="img-express" />
            <span className="font-express">ضمانت‌اصل‌‌بودن‌کالا</span>
          </a>
        </div>
      </div>
 </div>
    </>
  );
}

export default ProductFooter;
