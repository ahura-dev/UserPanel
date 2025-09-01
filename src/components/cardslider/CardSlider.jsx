import React from "react";
import "./CardSlider.css";
import Button from "../button/Button";
import shop from "../../assets/shop_cart.png";
import { FaFedex } from "react-icons/fa";

function CardSlider(props) {
  return (
    <>
      <div class="card-group  ">
        <div class="card" id="card">
          <img
            src={props.thumb}
            class="card-img-top  "
            id="img-card"
            alt="..."
          />
          <div class="card-body">
            <p
              class="card-text d-flex justify-content-center align-items-center  "
              style={{
                color: "rgb(63, 64, 100)",
                fontSize: "10px",
                fontWeight: "500",
              }}
            >
              {props.description}
            </p>
          </div>
          <div className="text-muted ">
            <div className="send_product d-flex ">
              <div className="send_p">
                <FaFedex
                  style={{
                    color: "#1028ff",
                    fontSize: "25px",
                    alignItems: "right",
                  }}
                />
                <span className="send_product_font">ارسال فردا</span>
              </div>
              <div className="price">
                {props.price}
                {props.currency}
              </div>
            </div>
          </div>

          <div class="card-footer">
            <button
              type="submit"
              className="btn btn-white px-4 py-2 card_button "
              style={{
                border: "0.3px solid rgb(239, 64, 86)",
                fontSize: "12px",
                color: "rgb(239, 64, 86)",
              }}
            >
              <img src={shop} alt="" className="shop_icon" id="shop_icon"/>
              <span>اضافه به سبد</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CardSlider;
