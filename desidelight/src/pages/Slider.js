import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaArrowLeft, FaArrowRight, FaCartPlus } from "react-icons/fa";
import "../components/CardCSS.css";
import { addToCart } from "../service/api";

const AUTO_SCROLL_INTERVAL = 3000;

const Slider = () => {
  const sliderRef = useRef(null);
  const [foods, setFoods] = useState([]);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8000/food/top-foods/")
      .then((response) => {
        setFoods(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // Auto-scroll effect
  useEffect(() => {
    if (!sliderRef.current || foods.length === 0) return;
    const interval = setInterval(() => {
      if (scrolling) return; // Don't auto-scroll while user is scrolling
      const slider = sliderRef.current;
      const maxScrollLeft = slider.scrollWidth - slider.clientWidth;
      if (Math.abs(slider.scrollLeft - maxScrollLeft) < 5) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: slider.offsetWidth, behavior: "smooth" });
      }
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(interval);
  }, [foods, scrolling]);

  // Pause auto-scroll on user scroll
  const handleUserScroll = () => {
    setScrolling(true);
    setTimeout(() => setScrolling(false), 1500);
  };

  const scrollLeft = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollTo({ left: slider.scrollLeft - slider.offsetWidth, behavior: 'smooth' });
  };
  const scrollRight = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollTo({ left: slider.scrollLeft + slider.offsetWidth, behavior: 'smooth' });
  };

  const handleAddToCart = (food) => {
    addToCart(food.id, 1, food.price, food.restaurant);
  };

  if (foods.length === 0) {
    return (
      <div style={{ display: "grid", placeContent: "center", width: "100%", height: "400px" }}>
        <div className="loader">
          <span className="loader-text">loading</span>
          <span className="load"></span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: 1200, margin: "0 auto", position: 'relative' }}>
      <h5 style={{ margin: 0, color: "#222", fontWeight: 600, marginBottom: 16 }}>Top Foods for you!</h5>
      <div style={{ position: 'relative' }}>
        {/* Left Button */}
        <button
          className="slider-btn left"
          onClick={scrollLeft}
          aria-label="Scroll Left"
          style={{
            position: 'absolute',
            left: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            background: '#fff',
            boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
            border: '1px solid #e0e0e0',
            color: '#198754',
            borderRadius: '50%',
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            outline: 'none',
            fontSize: 24,
            transition: 'background 0.18s, box-shadow 0.18s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#f5f5f5'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.13)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)'; }}
        >
          <FaArrowLeft />
        </button>
        {/* Right Button */}
        <button
          className="slider-btn right"
          onClick={scrollRight}
          aria-label="Scroll Right"
          style={{
            position: 'absolute',
            right: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            background: '#fff',
            boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
            border: '1px solid #e0e0e0',
            color: '#198754',
            borderRadius: '50%',
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            outline: 'none',
            fontSize: 24,
            transition: 'background 0.18s, box-shadow 0.18s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#f5f5f5'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.13)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)'; }}
        >
          <FaArrowRight />
        </button>
        <div
          className="slider"
          ref={sliderRef}
          style={{ gap: 32, paddingBottom: 8, overflowX: "auto", scrollBehavior: "smooth" }}
          onScroll={handleUserScroll}
        >
          {foods.map((food) => (
            <div
              className="slider-item"
              key={food.id}
              style={{ background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", minWidth: 300, maxWidth: 320, margin: "0 16px", flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center", padding: 16, transition: 'transform 0.25s cubic-bezier(.4,2,.6,1), box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'; }}
            >
              <div style={{ width: "100%", height: 160, overflow: "hidden", borderRadius: 8, marginBottom: 8, background: "#f7f7f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img
                  src={food.image && (food.image.startsWith("http") ? food.image : `http://localhost:8000${food.image}`)}
                  alt={food.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8, background: "#eee" }}
                  onError={e => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/320x160?text=No+Image'; }}
                />
              </div>
              <div style={{ color: "#198754", fontWeight: 500, fontSize: 15, marginBottom: 4, textAlign: "center" }}>{food.description}</div>
              <h3 style={{ color: "#222", fontWeight: 700, fontSize: 18, margin: "4px 0" }}>{food.name}</h3>
              <div style={{ color: "#ffd700", fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
                <span>⭐ {food.average_rating}</span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                <span style={{ color: "#198754", fontWeight: 500, fontSize: 15 }}>{food.restaurant}</span>
                <span style={{ color: "#198754", fontWeight: 500, fontSize: 15 }}>{food.price}/-</span>
              </div>
              <button
                className="btn text-dark"
                style={{ fontWeight: "bold", background: "#f5f5f5", border: "1px solid #198754", color: "#198754", borderRadius: 6, padding: "6px 16px", cursor: "pointer" }}
                onClick={() => handleAddToCart(food)}
              >
                <FaCartPlus /> &nbsp;ADD
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slider;
