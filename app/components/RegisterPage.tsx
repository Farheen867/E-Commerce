"use client";

import { useState } from "react";

import Link from "next/link";

import Navbar from "../components/Navbar";

import { useRouter } from "next/router";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [
    showSuccess,
    setShowSuccess,
  ] = useState(false);

  function handleRegister(
    event: any
  ) {
    if (
      event.target.name ===
      "name"
    ) {
      setName(
        event.target.value
      );
    } else if (
      event.target.name ===
      "email"
    ) {
      setEmail(
        event.target.value
      );
    } else if (
      event.target.name ===
      "password"
    ) {
      setPassword(
        event.target.value
      );
    } else if (
      event.target.name ===
      "confirmPassword"
    ) {
      setConfirmPassword(
        event.target.value
      );
    }
  }

  const handleSubmit =
    async () => {
      if (
        !name ||
        !email ||
        !password ||
        !confirmPassword
      ) {
        alert(
          "Please fill all fields"
        );

        return;
      }

      if (
        password !==
        confirmPassword
      ) {
        alert(
          "Passwords do not match"
        );

        return;
      }

      try {
        const response =
          await fetch(
            "/api/register",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                {
                  name,
                  email,
                  password,
                }
              ),
            }
          );

        const data =
          await response.json();

        if (response.ok) {
          setShowSuccess(true);

setTimeout(() => {
  router.push("/login");
}, 2000);
          setName("");
          setEmail("");
          setPassword("");
          setConfirmPassword(
            ""
          );
        } else {
          alert(
            data.message
          );
        }
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <>
      <Navbar />

      {showSuccess && (
        <div className="successPopup">
          <div className="successIcon">
            ✅
          </div>

          <div>
            <h3>
              Success
            </h3>

            <p>
              Account created
              successfully
            </p>
          </div>
        </div>
      )}

      <main className="loginPage">
        <div className="loginCard">
          <h1>Register</h1>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={name}
            onChange={
              handleRegister
            }
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={email}
            onChange={
              handleRegister
            }
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={password}
            onChange={
              handleRegister
            }
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={
              confirmPassword
            }
            onChange={
              handleRegister
            }
          />

          <button
            onClick={
              handleSubmit
            }
          >
            Create Account
          </button>

          <p>
            Already have an
            account?{" "}
            <Link href="/login">
              <span>
                Login
              </span>
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}