// components/FoodList.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../components/CardCSS.css";
import Loader from "../components/Loader";
import { fetchFoods, addToCart } from "../service/api";

const Explore = () => {
  const [foods, setFoods] = useState([]);
  const [loader, setloader] = useState(true);
  const history = useNavigate();
  const user = localStorage.getItem("userEmail");

  const handleAddToCart = (food) => {
    addToCart(food.id, 1, food.price, food.restaurant_name);
  };

  const handleDetailsClick = (id) => {
    history(`/food/${id}`);
  };

  useEffect(() => {
    const getFoods = async () => {
      try {
        const data = await fetchFoods();
        setFoods(data);
        setloader(false);
      } catch (error) {
        console.error("Error fetching foods:", error);
        setloader(false);
      }
    };

    getFoods();
  }, []);

  return (
    <div
      className={`container row mt-5 mx-auto `}
      style={{ fontFamily: "cursive" }}
    >
      <h3
        className="mt-5 text-center"
        style={{
          fontSize: "2rem",
          color: "#198754",
          textShadow: "0px 0px 10px",
          fontWeight: "bold",
          marginTop: "20px",
          textDecoration: "underline",
        }}
      >
        Explore our Delights
      </h3>
      <div className="mainCard">
        {loader ? (
          <Loader />
        ) : (
          foods.map((food) => (
            <div className="food-card" key={food.id}>
              <div className="food-card-header">
                <p>{food.restaurant_name}</p>
                <p className="food-card-rating">
                  <span>40-45 MINS</span>
                </p>
              </div>
              <hr />
              <div className="food-card-body">
                <div className="food-card-info">
                  <h3>{food.name}</h3>
                  <p>₹{food.price}</p>
                  <button
                    className="details-button"
                    onClick={() => handleDetailsClick(food.id)}
                  >
                    More Details
                  </button>
                </div>
                <div className="food-card-image-container">
                  <img src={`${food.image}`} alt={food.name} />
                  <button
                    className="add-button"
                    onClick={() => handleAddToCart(food)}
                  >
                    ADD
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Explore;


