"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";
import {
  FaEye,
  FaEyeSlash,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserShield,
} from "react-icons/fa";

const ROLES = [
  { value: "student", label: "Student", icon: <FaUserGraduate /> },
  { value: "supervisor", label: "Supervisor", icon: <FaChalkboardTeacher /> },
  { value: "admin", label: "Admin", icon: <FaUserShield /> },
];
import { message, Spin } from "antd";
import logoImg from "../../assets/IU WHITE.png";
const logo = logoImg.src;
import bgImageImg from "../../assets/iu_bg.jpg";
const bgImage = bgImageImg.src;
import Link from "next/link";
import { loginUser } from "../../utils/auth";
import { api } from "../../lib/api";

const Login = () => {
  const router = useRouter();
  const navigate = (to, opts) => (opts?.replace ? router.replace(to) : router.push(to));
  const [screen, setScreen] = useState("login");
  const [role, setRole] = useState("student");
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

    setLoading(true);
    try {
      const result = await api("/auth/login", {
        method: "POST",
        auth: false,
        body: { email: username.trim(), password, role },
      });
      loginUser(result);
      message.success("Login successful");
      navigate("/", { replace: true });
    } catch (err) {
      message.error(err.message);
    } finally {
      setLoading(false);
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
              {/* Role picker: a glass pill with a sliding highlight that uses
                  the same blue gradient as the Login button. */}
              <div className="role-select-label">Login as</div>
              <div
                className="role-select"
                role="radiogroup"
                aria-label="Login as"
                style={{
                  "--role-index": ROLES.findIndex((r) => r.value === role),
                  "--role-count": ROLES.length,
                }}
              >
                <div className="role-select-highlight" aria-hidden="true" />
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    role="radio"
                    aria-checked={role === r.value}
                    className={`role-option${role === r.value ? " active" : ""}`}
                    onClick={() => setRole(r.value)}
                  >
                    {r.icon}
                    <span className="role-option-text">{r.label}</span>
                  </button>
                ))}
              </div>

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
                <label htmlFor="login-username">Email</label>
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

              <button className="login-button" disabled={loading}>
                Login
              </button>

              <p className="auth-switch">
                New here? <Link href="/register">Create an account</Link>
              </p>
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
