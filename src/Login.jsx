import React from "react";
import "./Login.css";
import Footer from "./Footer";

const Login = () => {
  return (
    <div className="login-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo-area">
          <div className="logo">📅</div>
        </div>

        <div className="nav-links">
          <a
            onClick={() => {
              window.location.href = "/home";
            }}
          >
            Home
          </a>
          <a
            onClick={() => {
              window.location.href = "/contact";
            }}
          >
            CONTACT US
          </a>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="content">
        {/* LEFT SIDE */}
        <div className="left-section">
          <h1>VEVENTZ</h1>
          <p className="tagline">"Simplify" your Events</p>

          <p className="description">
            Explore the magic of our application 'VEVENTZ'. A go-to solution for
            managing amazing events effortlessly. From easy sign-ups to
            registering and managing event schedules, our user-friendly platform
            has everything you need for a flawless experience. With powerful
            features, trust our system to handle the details, and let's bring
            your event vision to life!!!
          </p>
        </div>

        {/* RIGHT SIDE LOGIN CARD */}
        <div className="login-card">
          <h2
            style={{
              marginBottom: "20px",
              color: "yellow",
            }}
          >
            Login Here
          </h2>
          <input type="text" placeholder="Enter Username Here" />

          <input type="password" placeholder="Enter Password Here" />

          <button
            className="login-btn"
            onClick={() => {
              window.location.href = "/home";
            }}
          >
            Login
          </button>

          <p className="signup-text">
            Don't have an account?{" "}
            <span
              onClick={() => {
                window.location.href = "/signup";
              }}
            >
              Sign up here
            </span>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
