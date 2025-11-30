import logo from "./logo.svg";
import "./App.css";
import React, { Component } from "react";
import Login from "./components/Login";
import { Route, Routes, BrowserRouter, Outlet } from "react-router-dom";
import Products from "./components/ProductsListing";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Profile from "./components/Profile";
import Header from "./components/Header";
import Payment from "./components/Payment";
import Parent from "./components/Parent";
import PropsState from "./components/PropsState";
import Demo from "./components/Demo";
import UseRef from "./components/UseRef";
import ReactRefExample from "./components/UseRef";
import UseContextExample from "./components/UseContextExample";
import Batching from "./components/Batching";
import Arrays from "./components/Arrays";

// function Layout() {
//   return (
//     <>
//       <Header />
//       <Outlet />
//     </>
//   );
// }
function App() {
  return (
    <Arrays />
    // <Parent />
    // <PropsState />
    // <Demo />
    // <ReactRefExample />
    // <UseContextExample />
    // <Batching />
    // <BrowserRouter>
    //   <Routes>
    //     <Route index element={<Login />} />
    //     <Route element={<Layout />}>
    //       <Route path="/Products" element={<Products />} />
    //       <Route path="/ProductDetails" element={<ProductDetails />} />
    //       <Route path="/Cart" element={<Cart />} />
    //       <Route path="/Profile" element={<Profile />} />
    //       <Route path="/Payment" element={<Payment />} />
    //     </Route>
    //   </Routes>
    // </BrowserRouter>
  );
}

export default App;
