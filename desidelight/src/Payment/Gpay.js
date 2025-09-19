import React, { useState } from "react";
import { FaGooglePay } from "react-icons/fa";
import style from "../pages/style.module.css";
import { useNavigate } from "react-router-dom";
const Gpay = () => {
  const [upi, setUpi] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (upi.includes("@")) {
      setSuccess(true);
      setError("");
    } else {
      setError("Please enter a valid UPI ID (must contain '@').");
      setSuccess(false);
    }
  };

  return (
    <div>
      <div
        className=""
        style={{ display: "grid", placeContent: "center", paddingTop: "100px" }}
      >
        <div className={`${style.modal} p-3`}>
          <h3 className="text-center mt-3">
            <FaGooglePay
              style={{ fontSize: "50px", color: "green", textAlign: "center" }}
            />
          </h3>
          {success ? (
            <div className={style.paymentSuccess}>
              <h3>Payment Successful!</h3>
              <p>Thank you for your order.</p>
            </div>
          ) : (
            <form className={style.form} onSubmit={handleSubmit}>
              <div className={style.credit_card_info_form}>
                <div className={style.input_container}>
                  <label htmlFor="upi_field" className={style.input_label}>
                    UPI ID
                  </label>
                  <input
                    id="upi_field"
                    className={style.input_field}
                    type="text"
                    value={upi}
                    onChange={e => setUpi(e.target.value)}
                    placeholder="yourupi@bank"
                    required
                  />
                </div>
                {error && <span className={style.validationMsg}>{error}</span>}
              </div>
              <button className={style.purchase_btn} type="submit">PAY</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gpay;
