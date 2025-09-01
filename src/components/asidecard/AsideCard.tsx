import React, { useEffect, useState } from "react";
import "./AsideCard.css";
import { useParams } from "react-router-dom";
import { getProduct } from "../../services/Api.ts";
import { IProduct } from "../../server";
import { FaStoreAlt } from "react-icons/fa";
import TextAnimation from "../text-animation/TextAnimation.jsx";
import Button from "../button/Button.jsx";
import { GoShieldCheck } from "react-icons/go";
import { TbTruck } from "react-icons/tb";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { FaFedex } from "react-icons/fa";
import { IoAlertCircleOutline } from "react-icons/io5";
import club from "../../assets/club-point.svg";
import check from "../../assets/check.png"
import "../../declarations.d.ts"

function AsideCard() {
  const params = useParams<{ id: string }>();

  const [product, setProduct] = useState<IProduct>();

  useEffect(() => {
    getProduct(params.id as string).then((data) => {
      setProduct(data);
    });
  }, []);

  return (
    <>
      <div className="aside p-2">
        <div className="title-seller d-flex justify-content-between align-items-center ">
          <span className="seller">{product?.seller}</span>
          <span style={{ color: "var(--active-blue)", fontSize: "0.7rem" }}>
            1فروشنده دیگر
          </span>
        </div>
        <div className="place_store d-flex justify-content-between mt-2">
          <FaStoreAlt className="icon_store mt-2 " />
         <img src={check} alt="Image" className="green_check" />
          <span className="corp d-flex align-items-center m-2">
            {product?.corporation}
          </span>
          <span className="d-flex align-items-center d_select">منتخب</span>
        </div>
        <div className="add-card">
          <span className="d-flex  justify-content-end text-muted mb-">
            {product?.price} {product?.currency}
          </span>
        </div>

        <TextAnimation />
        <Button />
        <div className="warranty d-flex align-align-items-center mt-4">
          <GoShieldCheck
            style={{
              width: "16px",
              height: "16px",
              marginLeft: "7px",
              fontWeight: "700",
            }}
          />
          <span>گارانتی‌اصالت‌و‌سلامت‌فیزیکی‌کالا</span>
        </div>

        <div className="send_product mt-3">
          <div className="delivery d-flex align-items-center justify-content-between mt-3">
            <div className="digikala-delivery  ">
              <div className="digi-icon d-flex align-items-center ">
                <TbTruck
                  style={{
                    color: "var(--button-color)",
                    fontSize: "14px",
                    marginLeft: "7px",
                  }}
                />
                <span style={{ color: "rgb(129, 133, 139)", fontSize: "12px" }}>
                  ارسال‌دیجی‌کالا
                </span>
              </div>
            </div>
            <MdKeyboardArrowLeft
              style={{ color: "rgb(129, 133, 139)", fontSize: "20px" }}
            />
          </div>
          <div className="delivery d-flex align-items-center justify-content-between mt-2 mb-3">
            <div className="digikala-delivery  ">
              <div className="digi-icon d-flex align-items-center mb-2">
                <FaFedex
                  style={{
                    color: "#1028ff",
                    fontSize: "20px",
                    marginLeft: "7px",
                  }}
                />
                <span style={{ color: "rgb(129, 133, 139)", fontSize: "12px" }}>
                  ارسال امروز (فعلا در شهر تهران و کرج)
                </span>
              </div>
            </div>
            <MdKeyboardArrowLeft
              style={{ color: "rgb(129, 133, 139)", fontSize: "20px" }}
            />
          </div>
        </div>

        <div className="club_star mt-2">
          <img src={club} alt="club_star" className="c-star" />
          <span>۸ امتیاز دیجی‌کلاب</span>
          <IoAlertCircleOutline style={{fontSize:"1.2rem"}} />
        </div>
      </div>
    </>
  );
}

export default AsideCard;
