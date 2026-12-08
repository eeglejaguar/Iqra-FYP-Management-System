"use client";

import { memo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { message, Spin } from "antd";
import { FaEye, FaEyeSlash, FaUserGraduate, FaChalkboardTeacher, FaCamera } from "react-icons/fa";
import "../login/login.css";
import "./register.css";
import logoImg from "../../assets/IU WHITE.png";
import bgImageImg from "../../assets/iu_bg.jpg";
import { api } from "../../lib/api";

// Admin accounts are created by the FYP office, so only these two self-register.
const ROLES = [
  { value: "student", label: "Student", icon: <FaUserGraduate /> },
  { value: "supervisor", label: "Supervisor", icon: <FaChalkboardTeacher /> },
];

const PROGRAMS = ["BSCS", "BSSE", "BSAI", "BSDS", "BSIT"];
const DESIGNATIONS = ["Lecturer", "Senior Lecturer", "Assistant Professor", "Associate Professor", "Professor"];

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  rollNumber: "",
  program: "",
  semester: "",
  employeeId: "",
  designation: "",
  expertise: "",
};

/** Text input with the same floating label as the login form. */
const Field = ({ id, label, type = "text", value, onChange, required, children, className = "" }) => (
  <div className={`float-field ${className}`}>
    <input id={id} type={type} value={value} placeholder=" " onChange={(e) => onChange(e.target.value)} required={required} />
    <label htmlFor={id}>
      {label}
      {required && " *"}
    </label>
    {children}
  </div>
);

/** Native select styled to match the underlined inputs. */
const SelectField = ({ id, label, value, onChange, options, required }) => (
  <div className="float-field select-field">
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} required={required} className={value ? "has-value" : ""}>
      <option value="" disabled hidden />
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
    <label htmlFor={id}>
      {label}
      {required && " *"}
    </label>
  </div>
);

const Register = () => {
  const router = useRouter();
  const [role, setRole] = useState("student");
  const [form, setForm] = useState(EMPTY);
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (name) => (value) => setForm((f) => ({ ...f, [name]: value }));

  const pickAvatar = (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      message.error("Profile picture must be a JPG, PNG or WebP image");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      message.error("Profile picture must be under 2 MB");
      return;
    }
    setAvatar(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      message.error("Passwords do not match");
      return;
    }

    const fields =
      role === "student"
        ? ["fullName", "email", "phone", "password", "rollNumber", "program", "semester"]
        : ["fullName", "email", "phone", "password", "employeeId", "designation", "expertise"];

    const body = new FormData();
    fields.forEach((k) => body.append(k, form[k].trim ? form[k].trim() : form[k]));
    if (avatar) body.append("avatar", avatar);

    setLoading(true);
    try {
      await api(`/auth/register/${role}`, { method: "POST", body, auth: false });
      if (role === "supervisor") {
        message.success("Registration received. You can log in once the FYP office approves your profile.", 6);
      } else {
        message.success("Account created. Please log in.");
      }
      router.push("/login");
    } catch (err) {
      message.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-page register-page"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.55) 40%, rgba(0, 0, 0, 0.35) 100%), url(${bgImageImg.src})`,
      }}
    >
      {loading && (
        <div className="loader-overlay">
          <Spin size="large" />
          <p>Creating your account...</p>
        </div>
      )}

      <div className="login-card register-card">
        <div className="register-header">
          <img src={logoImg.src} alt="Iqra University" className="register-logo" />
          <div>
            <h1>Create Account</h1>
            <span>Register for the FYP portal</span>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="role-select-label">Register as</div>
          <div
            className="role-select"
            role="radiogroup"
            aria-label="Register as"
            style={{ "--role-index": ROLES.findIndex((r) => r.value === role), "--role-count": ROLES.length }}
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

          {role === "supervisor" && (
            <p className="register-note">Supervisor profiles are reviewed by the FYP office before you can log in.</p>
          )}

          {/* Profile picture */}
          <label className="avatar-picker">
            <span className="avatar-circle" style={avatarPreview ? { backgroundImage: `url(${avatarPreview})` } : undefined}>
              {!avatarPreview && <FaCamera />}
            </span>
            <span className="avatar-text">{avatar ? avatar.name : "Add profile picture (optional)"}</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pickAvatar(e.target.files?.[0])} />
          </label>

          <div className="register-grid">
            <Field id="reg-name" label="Full Name" value={form.fullName} onChange={set("fullName")} required />
            <Field id="reg-email" label="Email" type="email" value={form.email} onChange={set("email")} required />
            <Field id="reg-phone" label="Phone" type="tel" value={form.phone} onChange={set("phone")} />

            {role === "student" ? (
              <>
                <Field id="reg-roll" label="Roll Number" value={form.rollNumber} onChange={set("rollNumber")} required />
                <SelectField id="reg-program" label="Program" value={form.program} onChange={set("program")} options={PROGRAMS} required />
                <SelectField
                  id="reg-semester"
                  label="Semester"
                  value={form.semester}
                  onChange={set("semester")}
                  options={["1", "2", "3", "4", "5", "6", "7", "8"]}
                />
              </>
            ) : (
              <>
                <Field id="reg-emp" label="Employee ID" value={form.employeeId} onChange={set("employeeId")} required />
                <SelectField id="reg-designation" label="Designation" value={form.designation} onChange={set("designation")} options={DESIGNATIONS} required />
                <Field id="reg-expertise" label="Area of Expertise" value={form.expertise} onChange={set("expertise")} />
              </>
            )}

            <Field
              id="reg-password"
              label="Password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={set("password")}
              required
              className="password-field"
            >
              <span className="eye" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </Field>
            <Field
              id="reg-confirm"
              label="Confirm Password"
              type={showPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={set("confirmPassword")}
              required
            />
          </div>
          <p className="register-hint">At least 8 characters, with a letter and a number.</p>

          <button className="login-button" disabled={loading}>
            Create Account
          </button>

          <p className="auth-switch">
            Already registered? <Link href="/login">Log in</Link>
          </p>
        </form>
      </div>

      <div className="login-footer">Iqra Project</div>
    </div>
  );
};

export default memo(Register);
