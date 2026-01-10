import logo from "./logo.svg";
import "./App.css";
import React, { Component, Suspense } from "react";
import Login from "./components/Login";
import { Route, Routes, BrowserRouter, Outlet, Link } from "react-router-dom";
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
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import Order_Summary from "./components/Order_Summary";
import NoMatch from "./components/NoMatch";
import Product from "./components/Product";
import FeaturedProducts from "./components/FeaturedProducts";
import NewProducts from "./components/NewProducts";
import Users from "./components/Users";
import UserDetails from "./components/UserDetails";
import Admin from "./components/Admin";
import CakeShop from "./components/CakeShop";
import CakeShop2 from "./components/CakeShop2";
import Counter from "./components/concepts";
import Cpp from "./components/concepts";
import DocTitleOne from "./components/DocTitleOne";
import DocTitleTwo from "./components/DocTitleTwo";
import CounterOne from "./components/CounterOne";
import CounterTwo from "./components/CounterTwo";
import UserForm from "./components/UserForm";

const LazyAbout = React.lazy(() => import("./components/About"));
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
    <>
      {/* <CakeShop />
      <CakeShop2 /> */}
      {/* <Counter /> */}
      {/* <Cpp /> */}
      {/* <DocTitleOne />
      <DocTitleTwo /> */}
      <CounterOne />
      <CounterTwo />
      <UserForm />
    </>

    // <Parent />
    // <PropsState />
    // <Demo />
    // <ReactRefExample />
    // <UseContextExample />
    // <Batching />
    // <BrowserRouter>
    //   <NavBar />
    //   <Routes>
    //     {/* <Route index element={<Login />} />
    //     <Route element={<Layout />}>
    //       <Route path="/Products" element={<Products />} />
    //       <Route path="/ProductDetails" element={<ProductDetails />} />
    //       <Route path="/Cart" element={<Cart />} />
    //       <Route path="/Profile" element={<Profile />} />
    //       <Route path="/Payment" element={<Payment />} /> */}
    //     {/* </Route> */}

    //     <Route path="/" element={<Home />} />
    //     <Route
    //       path="/About"
    //       element={
    //         <React.Suspense fallback="Loading......">
    //           <LazyAbout />
    //         </React.Suspense>
    //       }
    //     />
    //     <Route path="Order_Summary" element={<Order_Summary />} />
    //     <Route path="*" element={<NoMatch />} />
    //     <Route path="product" element={<Product />}>
    //       <Route index element={<FeaturedProducts />} />
    //       <Route path="featured" element={<FeaturedProducts />} />
    //       <Route path="new" element={<NewProducts />} />
    //     </Route>
    //     <Route path="users" element={<Users />}>
    //       <Route path=":userId" element={<UserDetails />} />
    //       <Route path="admin" element={<Admin />} />
    //     </Route>
    //   </Routes>
    // </BrowserRouter>
  );
}

export default App;
