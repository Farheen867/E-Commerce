"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/router";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    showSuccess,
    setShowSuccess,
  ] = useState(false);

  function handleLogin(
    event: any
  ) {
    console.log(
      event.target.value
    );

    if (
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
    }
  }

  const handleSubmit =
    async () => {
      if (
        !email ||
        !password
      ) {
        alert(
          "Please fill all fields"
        );

        return;
      }

      try {
        const response =
          await fetch(
            "/api/login",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                {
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
  router.push("/");
}, 2000);

          console.log(
            "Logged In User:",
            data.user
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
              Login successful
            </p>
          </div>
        </div>
      )}

      <main className="loginPage">
        <div className="loginCard">
          <h1>Login</h1>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={email}
            onChange={
              handleLogin
            }
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={password}
            onChange={
              handleLogin
            }
          />

          <button
            onClick={
              handleSubmit
            }
          >
            Login
          </button>

          <p>
            Don’t have an
            account?{" "}
            <Link href="/register">
              <span>
                Register
              </span>
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}