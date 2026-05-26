"use client";

import { useState } from "react";

import Navbar from "../components/Navbar";

export default function CheckoutPage() {
  const [
    paymentMethod,
    setPaymentMethod,
  ] = useState("COD");

  const [
    showSuccess,
    setShowSuccess,
  ] = useState(false);

  const placeOrder = () => {
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 2500);
  };

  return (
    <>
      {showSuccess && (
        <div className="successPopup">
          <div className="successIcon">
            ✅
          </div>

          <div>
            <h3>
              Order Confirmed
            </h3>

            <p>
              Order placed
              successfully
            </p>
          </div>
        </div>
      )}

      <Navbar />

      <main className="checkoutPage">
        <div className="checkoutCard">
          <h1>
            💳 Checkout
          </h1>

          <div className="paymentOptions">
            <label>
              <input
                type="radio"
                value="COD"
                checked={
                  paymentMethod ===
                  "COD"
                }
                onChange={(
                  e
                ) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              Cash On Delivery
            </label>

            <label>
              <input
                type="radio"
                value="Card"
                checked={
                  paymentMethod ===
                  "Card"
                }
                onChange={(
                  e
                ) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              Credit / Debit
              Card
            </label>

            <label>
              <input
                type="radio"
                value="UPI"
                checked={
                  paymentMethod ===
                  "UPI"
                }
                onChange={(
                  e
                ) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              UPI Payment
            </label>
          </div>

          <button
            className="checkoutBtn"
            onClick={
              placeOrder
            }
          >
            ✅ Place Order
          </button>
        </div>
      </main>
    </>
  );
}