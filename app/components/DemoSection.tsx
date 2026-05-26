"use client";

import {
  useState,
  useEffect,
} from "react";

import Link from "next/link";

const demoImages = [
  {
    id: 1,
    image:
  "https://images.unsplash.com/photo-1543508282-6319a3e2621f",
    title: "Sneakers",
    price: 120,
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    title: "Fashion Jacket",
    price: 150,
    isNew: true,
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    title: "Smart Watch",
    price: 220,
  },

  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    price: 90,
  },

  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Camera",
    price: 450,
  },

  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    title: "Smartphones",
    price: 999,
  },

  {
    id: 7,
    image:
    "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3",
  title: "Bag pack",
    price: 95,
  },

  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    title: "Perfumes",
    price: 70,
  },
];

type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
};

export default function DemoSection() {
  const [quantities, setQuantities] =
    useState<number[]>(
      demoImages.map(() => 1)
    );

  const [showMessage, setShowMessage] =
    useState(false);

  const increaseQty = (
    index: number
  ) => {
    const updatedQty = [
      ...quantities,
    ];

    updatedQty[index] += 1;

    setQuantities(updatedQty);
  };

  const decreaseQty = (
    index: number
  ) => {
    const updatedQty = [
      ...quantities,
    ];

    if (
      updatedQty[index] > 1
    ) {
      updatedQty[index] -= 1;
    }

    setQuantities(updatedQty);
  };

  const addToCart = async (
  index: number
) => {
  try {
    const selectedProduct =
      demoImages[index];

    await fetch("/api/cart", {
  method: "POST",

  headers: {
    "Content-Type":
      "application/json",
  },

  body: JSON.stringify({
    productId:
      selectedProduct.id,

    title:
      selectedProduct.title,

    image:
      selectedProduct.image,

    price:
      selectedProduct.price,

    quantity:
      quantities[index],
  }),
});

window.dispatchEvent(
  new Event("cartUpdated")
);

    window.dispatchEvent(
      new Event("storage")
    );

    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 2500);
  } catch (error) {
    console.log(error);
  }
};
  return (
    <>
      {showMessage && (
        <div className="customAlert">
          <div className="alertIcon">
            🛒
          </div>

          <div>
            <h3>
              Added To Cart
            </h3>

            <p>
              Product added successfully
            </p>
          </div>
        </div>
      )}

      <section className="demoSection">
        <h1 className="demoCount">
          35+
        </h1>

        <p className="demoSubTitle">
          Server side rendered
        </p>

        <h2 className="demoTitle">
          DEMOS & PAGES
        </h2>

        <div className="demoGrid">
          {demoImages.map(
            (
              item,
              index
            ) => (
              <div
                className="demoItem"
                key={`${item.id}-${index}`}
              >
                <div className="demoCard">
                  {item.isNew && (
                    <span className="newBadge">
                      New
                    </span>
                  )}

                  <img
                    src={
                      item.image
                    }
                    alt={
                      item.title
                    }
                  />
                </div>

                <h3 className="demoCardTitle">
                  {item.title}
                </h3>

                <p className="demoPrice">
                  $
                  {item.price}
                </p>

                <div className="quantityContainer">
                  <button
                    className="qtyBtn"
                    onClick={() =>
                      decreaseQty(
                        index
                      )
                    }
                  >
                    ➖
                  </button>

                  <span className="qtyNumber">
                    {
                      quantities[
                        index
                      ]
                    }
                  </span>

                  <button
                    className="qtyBtn"
                    onClick={() =>
                      increaseQty(
                        index
                      )
                    }
                  >
                    ➕
                  </button>
                </div>

                <button
                  className="cartBtn"
                  onClick={() =>
                    addToCart(
                      index
                    )
                  }
                >
                  🛒 Add To Cart
                </button>
              </div>
            )
          )}
        </div>

        <Link href="/cart">
          <button className="purchaseDemoBtn">
            🧺 Go To Cart
          </button>
        </Link>
      </section>
    </>
  );
}