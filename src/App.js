import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Store from "./pages/store/Store";
// import Adverstiment from "./components/header/adverstiment/Adverstiment";
// import Navbar from "./components/header/navbar/Navbar";
// import NavMenu from "./components/header/nav-menu/NavMenu";
import Layout from "./components/layout/Layout.tsx";
import Product from "./pages/product/Product.tsx";
// import { useState, useEffect } from "react";
// import { Grid } from "react-loader-spinner";

function App() {
  // const [loading, setLoading] = useState(false);
  // useEffect(() => {
  //   setLoading(true);
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 500);
  // }, []);

  return (
    
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/product/:id" element={<Product />} />
          </Routes>
        </Layout>

  );
}

export default App;
