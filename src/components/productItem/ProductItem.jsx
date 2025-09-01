import React from "react";
// import cream from "../../assets/images/small-pics/green-cream.webp";
import "./ProductItem.css";
import Button from "../button/Button";
import { FaFedex } from "react-icons/fa";
import { Link } from "react-router-dom";

function ProductItem(props) {
  return (
    <>
      <div className="container ">
        <div className="col-12 col-lg-10 mx-auto my-3">
          <div className="row ">
          <div class="card-group ">
              <div class="card">
                  <img src={props.thumb} class="card-img-top img-card " alt="..."/>
                     <div class="card-body">
                        <h5 class="card-title" style={{color:"rgb(63, 64, 100)", fontSize:"14px", fontWeight:"700"}}>{props.product_name}</h5>
                        <p class="card-text  text-truncate" style={{color:"rgb(63, 64, 100)", fontSize:"12px"}}>{props.description}</p>
                          </div>
                         <div class="card-footer">
                 <small class="text-muted"><Button className="red_button" /></small>
    </div>
  </div>
  </div>



          </div>
        </div>
      </div>
    </>
  );
}


export default ProductItem;
