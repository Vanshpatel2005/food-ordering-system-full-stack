import axios from "axios";
import React, { useState } from "react";
import style from "./style.module.css";
import { BsCartCheckFill } from "react-icons/bs";
import { FaBackward, FaEdit } from "react-icons/fa";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import { useLocation, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import Loader from "../components/Loader";

const Payment = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [success, setSuccess] = useState(false);

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/[^0-9]/g, ''); // Only numbers
    if (value.length > 16) value = value.slice(0, 16);
    setCardNumber(value);
  };

  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/[^0-9]/g, ''); // Only numbers
    if (value.length > 3) value = value.slice(0, 3);
    setCvv(value);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/[^0-9]/g, ''); // Only numbers
    if (value.length > 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    if (value.length > 5) value = value.slice(0, 5);
    setExpiry(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      setSuccess(true);
    }, 1000);
  };

  return (
    <div className={style.paymentPage}>
      <h2 className={style.paymentTitle}>Card Payment</h2>
      {success ? (
        <div className={style.paymentSuccess}>
          <h3>Payment Successful!</h3>
          <p>Thank you for your order.</p>
        </div>
      ) : (
        <form className={style.paymentForm} onSubmit={handleSubmit}>
          <label className={style.paymentLabel}>
            Card Number
            <input
              className={style.paymentInput}
              type="text"
              value={cardNumber}
              onChange={handleCardNumberChange}
              placeholder="1234 5678 9012 3456"
              maxLength={16}
              required
            />
          </label>
          {cardNumber.length > 0 && cardNumber.length !== 16 && (
            <span className={style.validationMsg}>Card number must be 16 digits</span>
          )}
          <div className={style.paymentRow}>
            <label className={style.paymentLabel}>
              Expiry
              <input
                className={style.paymentInput}
                type="text"
                value={expiry}
                onChange={handleExpiryChange}
                placeholder="MM/YY"
                maxLength={5}
                required
              />
            </label>
            <label className={style.paymentLabel}>
              CVV
              <input
                className={`${style.paymentInput} ${style.cvv}`}
                type="password"
                value={cvv}
                onChange={handleCvvChange}
                placeholder="123"
                maxLength={3}
                required
              />
            </label>
          </div>
          {cvv.length > 0 && cvv.length !== 3 && (
            <span className={style.validationMsg}>CVV must be 3 digits</span>
          )}
          <button
            className={style.purchase_btn}
            type="submit"
            disabled={cardNumber.length !== 16 || cvv.length !== 3}
          >
            Pay Now
          </button>
        </form>
      )}
    </div>
  );
};

export default Payment;
