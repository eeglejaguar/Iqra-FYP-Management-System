"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { message, Spin } from "antd";
import logoImg from "../../assets/IU WHITE.png";
const logo = logoImg.src;
import bgImageImg from "../../assets/iu_bg.jpg";
const bgImage = bgImageImg.src;
import { loginUser, getAuthUser } from "../../utils/auth";
import baseURL from "../../globals/config/url.var";

const Login = () => {
  const router = useRouter();
  const navigate = (to, opts) => (opts?.replace ? router.replace(to) : router.push(to));
   // All static users
    const users = [
      {
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin",
        username: "admin",
      },
      {
        email: "supervisor@gmail.com",
        password: "supervisor123",
        role: "supervisor",
        username: "supervisor",
      },
      {
        email: "student@gmail.com",
        password: "student123",
        role: "student",
        username: "student",
      },
    ];

  const [screen, setScreen] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [timer, setTimer] = useState(60);
  const [loading, setLoading] = useState(false);

  const otpRef = useRef();

  // /* 🔐 AUTO REDIRECT IF ALREADY LOGGED IN */
  // useEffect(() => {
  //   const user = getAuthUser();
  //   if (user?.role === "admin") {
  //     navigate("/manage-discounting", { replace: true });
  //   }
  //   if (user?.role === "user") {
  //     navigate("/receiver-discount", { replace: true });
  //   }
  // }, [navigate]);

  /* ---------------- LOGIN ---------------- */
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      message.error("Please enter email and password");
      return;
    }

   

    // Find matching user
    const matchedUser = users.find(
      (user) => user.email === username && user.password === password,
    );

    if (matchedUser) {
      const formattedUser = {
        email: matchedUser.email,
        username: matchedUser.username,
        role: matchedUser.role,
      };

      localStorage.setItem("user", JSON.stringify(formattedUser));

      console.log("User logged in:", formattedUser);

      loginUser(formattedUser);

      message.success("Login successful");

      navigate("/", { replace: true });
    } else {
      message.error("Invalid credentials");
    }
  };

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    if (screen.includes("Otp")) {
      const i = setInterval(() => setTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
      return () => clearInterval(i);
    }
  }, [screen]);

  const goBackToLogin = () => {
    setScreen("login");
    setPassword("");
    setNewPassword("");
  };

  return (
    <div
      className="login-page"
      style={{
        // Dark overlay on top of the photo: strongest on the left (behind the
        // login panel), lighter on the right. Raise/lower the alpha values
        // (0.75 / 0.35) to make it darker/lighter.
        backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.55) 40%, rgba(0, 0, 0, 0.35) 100%), url(${bgImage})`,
      }}
    >
      {loading && (
        <div className="loader-overlay">
          <Spin size="large" />
          <p>Please wait...</p>
        </div>
      )}

      <div className="login-card">
        <div className="logo">
          <img src={logo} alt="logo" height="80" />
        </div>

        {screen === "login" && (
          <>
            <h1>Login</h1>
            <span>Enter your account details</span>

            <form className="login-form" onSubmit={handleLogin}>
              {/* Floating labels: the label sits inside the field and moves up
                  on hover, focus, or once the field has a value. The single-space
                  placeholder is required for the :placeholder-shown CSS check. */}
              <div className="float-field">
                <input
                  id="login-username"
                  type="email"
                  value={username}
                  placeholder=" "
                  onChange={(e) => setUsername(e.target.value)}
                />
                <label htmlFor="login-username">Username</label>
              </div>

              <div className="float-field password-field">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  placeholder=" "
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label htmlFor="login-password">Password</label>
                <span onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEye /> : <FaEyeSlash />}
                </span>
              </div>

              {passwordError && (
                <span className="error-text">{passwordError}</span>
              )}

              <span
                className="forgot-password"
                onClick={() => setScreen("forgotEmail")}
              >
                Forgot Password?
              </span>

              <button className="login-button">Login</button>
            </form>
          </>
        )}
      </div>

      <div className="login-footer">
        Iqra Project
      </div>
    </div>
  );
};

export default memo(Login);
