import React, { useEffect, useState } from "react";
import "./Store.css";
import ProductItem from "../../components/productItem/ProductItem";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/Api.ts";


function Store() {
  const [products, setProducts] = useState([0]);

  useEffect(() => {
    getProducts().then((result) => {
      setProducts(result);
    });
  }, []);

  return (
    <div className="container">

      <div className="store  ">

{products.map((item) => (
          <Link key={item.id} to={`/product/${item.id}`}>
            <ProductItem
              price={item.price}
              description={item.description}
              product_name={item.product_name}
              thumb={item.thumb}
              currency={item.currency}
            />
          </Link>
        ))}


      




</div>


    </div>
  );
}

export default Store;
