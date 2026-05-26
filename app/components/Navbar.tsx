"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

export default function Navbar() {
  const [cartCount, setCartCount] =
    useState(0);

  const fetchCartCount =
    async () => {
      try {
        const response =
          await fetch(
            "/api/cart"
          );

        const data =
          await response.json();

        if (
          Array.isArray(data)
        ) {
          const totalQty =
            data.reduce(
              (
                total,
                item
              ) =>
                total +
                item.quantity,
              0
            );

          setCartCount(
            totalQty
          );
        } else {
          setCartCount(0);
        }
      } catch (error) {
        console.log(error);

        setCartCount(0);
      }
    };

  useEffect(() => {
    fetchCartCount();

    window.addEventListener(
      "cartUpdated",
      fetchCartCount
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        fetchCartCount
      );
    };
  }, []);

  return (
    <header className="navbar">
      {/* LOGO */}
      <div className="logo">
        🛍️ Bonik
      </div>

      {/* NAV LINKS */}
      <nav className="navLinks">
        <Link href="/">
          🏠 Home
        </Link>

        <Link href="/demos">
          🛍️ Products
        </Link>

        <Link href="/cart">
          🧺 Cart (
          {cartCount})
        </Link>

        <Link href="/graphs">
          📊 Analytics
        </Link>

        <Link href="/features">
          ✨ Features
        </Link>

        <Link href="/documentation">
          📘 Docs
        </Link>

        <Link href="/login">
          👤 Login
        </Link>
      </nav>

      <button className="outlineBtn">
        🚀 Get Started
      </button>
    </header>
  );
}