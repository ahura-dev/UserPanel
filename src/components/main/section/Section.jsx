import React, { useEffect, useState } from "react";
import "./Section.css";
import recently from "../../../assets/recently.svg";
import recieve from "../../../assets/recieve.svg";
import reject from "../../../assets/reject.svg";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { getProducts } from "../../../services/Api.ts"
import { Link } from "react-router-dom";
import CardSlider from "../../cardslider/CardSlider.jsx";

function Section() {
  const [products, setProducts] = useState([0]);

  useEffect(() => {
    getProducts().then((result) => {
      setProducts(result);
    });
  }, []);
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 1024 },
      items: 3,
    },
    desktop: {
      breakpoint: { max: 1024, min: 800 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 800, min: 575 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 576, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <>
      <div className="section col-12 col-lg-8">
        <div className="heading col-12 col-lg-12">
          <div className="order-line">
            <h2>سفارش‌های من</h2>
            <p>
              {" مشاهده همه"}
              <i class="fa-solid fa-angle-left"></i>
            </p>
          </div>
          <div className="order-panel d-flex">
            <div className="recently col-lg-4 d-flex">
              <img src={recently} alt="" />
              <div className="detail">
                <p>0 سفارش</p>
                <p>جاری </p>
              </div>
            </div>
            <div className="recently col-lg-4 d-flex">
              <img src={recieve} alt="" />
              <div className="detail">
                <p>7 سفارش</p>
                <p>تحویل شده </p>
              </div>
            </div>
            <div className="recently col-lg-4 d-flex">
              <img src={reject} alt="" />
              <div className="detail">
                <p>0 سفارش</p>
                <p>مرجوع شده </p>
              </div>
            </div>
          </div>
        </div>
        {/* ..................... */}

        <div className="article col-12 col-lg-12 ">
          <div className="order-line">
            <h2>خریدهای پرتکرار</h2>
          </div>

          <Carousel responsive={responsive}>
            {products.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`}>
                <CardSlider
                  price={item.price}
                  description={item.description}
                  product_name={item.product_name}
                  thumb={item.thumb}
                  currency={item.currency}
                />
              </Link>
            ))}
          </Carousel>
        </div>
      </div>
    </>
  );
}

export default Section;
