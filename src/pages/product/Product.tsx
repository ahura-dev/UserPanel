import React, { useEffect, useState } from "react";
import "./Product.css";
import { useParams } from "react-router-dom";
import Button from "../../components/button/Button.jsx";
import { getProduct } from "../../services/Api.ts";
import { IProduct } from "../../server.ts";
import { FaRegHeart } from "react-icons/fa";
import { IoShareSocialSharp } from "react-icons/io5";
import { PiBellRinging } from "react-icons/pi";
import { TbChartDotsFilled } from "react-icons/tb";
import { MdCompare } from "react-icons/md";
import { MdOutlineFormatListBulleted } from "react-icons/md";
import { FaBullhorn } from "react-icons/fa";
import { FaStoreAlt } from "react-icons/fa";
import { MdOutlineStar } from "react-icons/md";
import { IoIosAlert } from "react-icons/io";
import { PiStarFourBold } from "react-icons/pi";
import { MdKeyboardArrowLeft } from "react-icons/md";
import AsideCard from "../../components/asidecard/AsideCard.tsx";
import ProductFooter from "../../components/productFooter/ProductFooter.jsx";
import truck from "../../assets/truck.svg"
import "../../declarations.d.ts"



function Product() {
  const params = useParams<{ id: string }>();

  const [product, setProduct] = useState<IProduct>();

  useEffect(() => {
    getProduct(params.id as string).then((data) => {
      setProduct(data);
    });
  }, []);

  return (
    <div>
      <div className="product_items_details bg-body shadow-sm">
        <div className="row">
          <div className="item-center-top  d-flex justify-content-between mb-5 ">
            {/* .......Right .TITLE.......... */}
            <div className="col-12 col-lg-4 title-link d-flex gap-3">
              <p>دیجی‌کالا</p>/<p>زیبایی‌و‌سلامت</p>/<p>مراقبت‌پوست</p>/
              <p>کرم مرطوب کننده و آبرسان</p>
            </div>

            <div className="col-12 col-lg-3 title-link  d-flex justify-content-end gap-2">
              <p>ثبت آگهی در پیندو </p>
              <FaBullhorn
                style={{ transform: "rotate(-40deg)" }}
                className="icon-1"
              />
              <p>فروش در دیجی‌کالا </p>
              <FaStoreAlt className="icon-1" />
            </div>
          </div>
          {/* ...................... */}

          {/* ..........  TITLE............ */}
          <div className="d-flex justify-content-between product_box">
            <div className=" col-12 col-lg-5 d-flex image  right_box ">
              <div className="col-lg-1 flex-column d-flex   align-items-center">
                <div className="share_alert">
                  <div className="  h-auto mb-2 mt-3 ">
                    <FaRegHeart />
                  </div>
                  <div className="  h-auto mt-1 mb-2 ">
                    <IoShareSocialSharp
                      style={{ transform: "rotate(180deg)" }}
                    />
                  </div>
                  <div className=" h-auto mt-1 mb-2">
                    <PiBellRinging />
                  </div>
                  <div className="  h-auto mt-1 mb-2">
                    <TbChartDotsFilled />
                  </div>
                  <div className=" h-auto mt-1 mb-2">
                    <MdCompare />
                  </div>
                  <div className=" h-auto mt-1 mb-2">
                    <MdOutlineFormatListBulleted
                      style={{ transform: "rotate(180deg)" }}
                    />
                  </div>
                </div>
              </div>
              <div className="col col-lg-11  d-flex justify-content-center align-items-baseline  ">
                <img src={product?.image} alt="" className="items-img" />
              </div>
            </div>
            {/* ............................. */}

            <div className=" col-12 col-lg-7 image  ">
              <div className="items-top-address ">
                <p className="p-1">{product?.product_name}</p>
                <h3 className="description mb-4 lh-">{product?.description}</h3>
              </div>
              {/* .........PROPERTY........... */}

              <div className="product_box_detail d-flex justify-content-between ">
                {/* .....CONTENT-CENTER............. */}
                <div className=" col-12 col-lg-7  flex-column">
                  <div className="rating d-flex flex-start border border-start-0 border-bottom-0 border-end-0 align-items-center ">
                    <MdOutlineStar
                      style={{ color: "#F7A821", fontSize: "1.2rem" }}
                    />
                    <div className="score">
                      <div className="point">{product?.rating}</div>
                    </div>
                    <p
                      className="pas d-flex m-0"
                      style={{ color: "#c0c2c5", fontSize: "0.6rem" }}
                    >
                
                      (امتیاز 301 خریدار)
                    </p>
                    <div className="rounded "></div>
                    <p  className="pas d-flex m-0"  style={{  color: "var(--active-blue)", fontSize: "0.7rem",  }} >

                      165 دیدگاه
                    </p>
                  </div>
                  <div className="property ">
                    <p className=" mt-3">{product?.property}</p>

                    <div className="property_ingredient d-flex gap-3 mb-3">
                      <div className="Combinations flex-colum p-1">
                        <h3 className="combin  ">ترکیبات</h3>
                        <span className="parabon ">بدون پارابن</span>
                      </div>

                      <div className="useful   flex-column p-1 ">
                        <h3 className="combin">مناسب برای</h3>
                        <span className="parabon">
                          {product?.men} و {product?.women}
                        </span>
                      </div>
                    </div>

                    <h2 className="title mt-4">
                      <span>مشاهده‌همه‌ویژگی‌ها</span>
                    </h2>

                    <div className="reject mt-3">
                      <IoIosAlert
                        style={{ color: "#81858B", fontSize: "1.3rem" }}
                      />
                      <span
                        style={{
                          color: "#81858b",
                          fontSize: "0.7rem",
                          fontWeight: "400",
                        }}
                      >
                        {product?.reject_product}
                      </span>
                    </div>

                    <div className="shipping border border-1 mt-3 h-auto d-flex  flex-column p-2 ">
                      <div className="star">
                        <PiStarFourBold
                          style={{
                            color: "rgb(177, 43, 164)",
                            fontSize: "1.5rem",
                            fontWeight: "500",
                          }}
                        />
                        <span
                          className="m-1"
                          style={{
                            color: "rgb(177, 43, 164)",
                            fontSize: "0.9rem",
                            fontWeight: "500",
                          }}
                        >
                          ارسال رایگان سفارش‌ها برای اعضای دیجی‌پلاس
                        </span>
                      </div>

                      <ul>
                        <div
                          className="height-line "
                          style={{
                            color: "rgb(129, 133, 139)",
                            fontSize: "13px",
                            margin: "5px 13px 0 0",
                          }}
                        ></div>

                        <li className="d-flex align-items-center">
                          <div
                            className="rounded"
                            style={{
                              backgroundColor: "rgb(177, 43, 164)",
                              fontSize: "1.5rem",
                              marginRight: "-1px",
                              marginLeft: "15px",
                            }}
                          ></div>
                          <span
                            style={{
                              color: "rgb(129, 133, 139)",
                              fontSize: "13px",
                            }}
                          >
                            ارسال رایگان بیشتر، ویژه سوپرمارکت
                          </span>
                        </li>
                        <div
                          className="height-line "
                          style={{
                            color: "rgb(129, 133, 139)",
                            fontSize: "13px",
                            margin: "5px 13px 0 0",
                          }}
                        ></div>
                        <li className="d-flex align-items-center">
                          <div
                            className="rounded"
                            style={{
                              backgroundColor: "rgb(177, 43, 164)",
                              fontSize: "1.5rem",
                              marginRight: "-1px",
                              marginLeft: "15px",
                            }}
                          ></div>
                          <span
                            style={{
                              color: "rgb(129, 133, 139)",
                              fontSize: "13px",
                            }}
                          >
                            پشتیبانی احتصاصی{" "}
                          </span>
                        </li>
                      </ul>
                      <div className="subscription d-flex justify-content-between  ">
                        <div className="buy-subscription d-flex align-items-center ">
                          <div className="pay mr-5">
                            <span
                              style={{
                                color: "rgb(25, 191, 211)",
                                fontSize: "13px",
                              }}
                            >
                              خرید اشتراک
                              <MdKeyboardArrowLeft
                                style={{
                                  color: "rgb(25, 191, 211)",
                                  fontSize: "20px",
                                }}
                              />
                            </span>
                          </div>
                        </div>
                        <img src={truck} alt="" className="truck_image_pay" />
                      </div>
                    </div>
                  </div>
                </div>
                {/* ........................... */}

                {/* ..........SELLER.................. */}
                <div className="col-12 col-lg-4">
                <AsideCard />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

 
<ProductFooter />

      {/* <Button /> */}
    </div>
  );
}

export default Product;
