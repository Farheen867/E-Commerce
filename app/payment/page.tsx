"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";

export default function PaymentPage() {
  const router = useRouter();

  const handleCOD = () => {
    alert(
      "Order Placed Successfully with Cash On Delivery"
    );

    router.push("/");
  };

  const handleOnlinePayment =
    async () => {
      try {
        const response =
          await fetch(
            "/api/create-order",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                amount: 500,
              }),
            }
          );

        const order =
          await response.json();

        const options = {
          key: process.env
            .NEXT_PUBLIC_RAZORPAY_KEY_ID,

          amount: order.amount,

          currency:
            order.currency,

          name: "Bonik Store",

          description:
            "Order Payment",

          order_id: order.id,

          handler: function (
            response: any
          ) {
            alert(
              "Payment Successful"
            );

            console.log(
              response
            );

            router.push("/");
          },

          theme: {
            color:
              "#ef476f",
          },
        };

        const razorpay =
          new (window as any).Razorpay(
            options
          );

        razorpay.open();
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <>
     <Script src="https://checkout.razorpay.com/v1/checkout.js" />
    <main className="paymentPage">
      <div className="paymentCard">
        <h1>Select Payment Method</h1>

        <button
          className="paymentBtn"
          onClick={handleCOD}
        >
          Cash On Delivery
        </button>

        <button
          className="paymentBtn"
          onClick={
            handleOnlinePayment
          }
        >
          Pay By Card
        </button>

        <button
          className="paymentBtn"
          onClick={
            handleOnlinePayment
          }
        >
          Pay Using UPI
        </button>
      </div>
    </main>
    </>
  );
}