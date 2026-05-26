"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import Navbar from "../components/Navbar";

type CartItem = {
  _id: string;

  productId: number;

  title: string;

  price: number;

  quantity: number;
};

export default function CartPage() {
  const [cartItems, setCartItems] =
    useState<CartItem[]>([]);

  const fetchCart =
    async () => {
      try {
        const response =
          await fetch(
            "/api/cart"
          );

        const data =
          await response.json();

        setCartItems(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.log(error);

        setCartItems([]);
      }
    };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (
  productId: number
) => {
  try {
    await fetch("/api/cart", {
      method: "DELETE",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        productId,
      }),
    });

    fetchCart();

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  } catch (error) {
    console.log(error);
  }
};

  const subtotal =
    cartItems.reduce(
      (total, item) =>
        total +
        item.price *
          item.quantity,
      0
    );

  const deliveryFee = 50;

  const total =
    subtotal + deliveryFee;

  return (
    <>
      <Navbar />

      <main className="cartPage">
        <h1 className="cartPageTitle">
          🛒 Shopping Cart
        </h1>

        <div className="cartPageContainer">
          {/* LEFT SIDE */}
          <div className="cartProducts">
            {cartItems.length ===
            0 ? (
              <div className="emptyCartContainer">
                <h2>
                  🛒 Cart is Empty
                </h2>

                <p>
                  Add products to
                  continue shopping
                </p>

                <Link href="/demos">
                  <button className="cartBtn">
                    🛍️ Continue Shopping
                  </button>
                </Link>
              </div>
            ) : (
              cartItems.map(
                (
                  item,
                  index
                ) => (
                  <div
                    className="cartProductCard"
                    key={`${item._id}-${index}`}
                  >
                    <div>
                      <h2>
                        {
                          item.title
                        }
                      </h2>

                      <p>
                        💲 Price:
                        $
                        {
                          item.price
                        }
                      </p>

                      <p>
                        📦 Quantity:
                        {
                          item.quantity
                        }
                      </p>

                      <p>
                        💰 Total:
                        $
                        {item.price *
                          item.quantity}
                      </p>
                    </div>

                    <div className="cartRight">
  <h3>
    $
    {item.price *
      item.quantity}
  </h3>

  <button
    className="removeBtn"
    onClick={() =>
      removeItem(
        item.productId
      )
    }
  >
    ❌ Remove
  </button>
</div>
                  </div>
                )
              )
            )}
          </div>

          {/* RIGHT SIDE */}

          {cartItems.length >
            0 && (
            <div className="summaryCard">
              <h2>
                📋 Order Summary
              </h2>

              <div className="summaryRow">
                <span>
                  Subtotal
                </span>

                <span>
                  ${subtotal}
                </span>
              </div>

              <div className="summaryRow">
                <span>
                  Delivery Fee
                </span>

                <span>
                  ${deliveryFee}
                </span>
              </div>

              <div className="summaryRow totalRow">
                <span>
                  Total
                </span>

                <span>
                  ${total}
                </span>
              </div>

              <Link href="/checkout">
                <button className="checkoutBtn">
                  💳 Proceed To
                  Checkout
                </button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}