import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Header from "./Header";

const Products = () => {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        return res.json();
      })
      .then((response) => {
        // console.log("response", response);
        setData(response);
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, []);
  const filteredItems = data.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div>
      <div>
        <input
          style={{ width: "500px", height: "25px", marginBottom: "10px" }}
          type="text"
          placeholder="search for products here..."
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>
      <Carousel showThumbs={false} autoPlay infiniteLoop interval={1300}>
        <div>
          <img
            src="https://img.freepik.com/free-vector/gradient-shopping-discount-horizontal-sale-banner_23-2150321996.jpg?semt=ais_hybrid&w=740&q=80"
            alt="img1"
          />
        </div>
        <div>
          <img
            src="https://cdn.prod.website-files.com/605826c62e8de87de744596e/66b9a6e282d716e7275150bc_6304b1946c00a080ef3dd768_nike.jpeg"
            alt="img2"
          />
        </div>
        <div>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ64uZ6QmswbOtOyhdVCxEpTrcAdrwi0hkhcA&s"
            alt="img3"
          />
        </div>
      </Carousel>

      {filteredItems.map((e) => {
        // console.log("product", e);
        return (
          <>
            <div
              style={{
                width: 300,
                height: 450,
                border: "1px solid black",
                borderRadius: 5,
                margin: 5,
                float: "left",
              }}
              onClick={() => {
                navigate("/ProductDetails", { state: { productData: e } });
              }}
            >
              <img
                style={{ width: 100, height: 300 }}
                src={e.image}
                alt={"sdf"}
              />
              <p>{e.title}</p>
              <p>{e.category}</p>
              <p>{e.price}</p>
            </div>
          </>
        );
      })}
    </div>
  );
};

export default Products;
